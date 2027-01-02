import test from'node:test';
import assert from'node:assert/strict';
import fs from'node:fs';
import path from'node:path';
import{fileURLToPath}from'node:url';
import{createRequire}from'node:module';
import{generateMatrix,cleanCustomRole,statusCode,matchRule,reviewedSources}from'../js/training-matrix-engine.mjs';
import{buildTrainingWorkbook}from'../js/training-matrix-export.mjs';

const require=createRequire(import.meta.url),ExcelJS=require('../vendor/exceljs.min.js');
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const catalog=JSON.parse(fs.readFileSync(path.join(root,'data/training-matrix/catalog-v0.3.json'),'utf8'));
const data={...catalog,risks:catalog.risk_tags};
const keyAttributes=data.risks.filter(x=>x.applicability_mode==='tri_state').map(x=>x.id);
const profile=(overrides={})=>{
  const inputRisks=overrides.risks||[],applicability=Object.fromEntries(keyAttributes.map(id=>[id,'no']));
  for(const id of inputRisks)if(keyAttributes.includes(id))applicability[id]='yes';
  return{industry:'manufacturing',roles:['operator'],personnelStatuses:[],risks:inputRisks.filter(id=>!keyAttributes.includes(id)),applicability,specialWorkModes:{},customRole:'',...overrides,applicability:{...applicability,...overrides.applicability},risks:inputRisks.filter(id=>!keyAttributes.includes(id))};
};

test('V0.3 数据规模、唯一 ID 与交叉引用完整',()=>{
  assert.equal(data.version,'0.3.3');assert.equal(data.verified_at,'2026-08-25');
  assert.ok(data.industries.length>=5);assert.ok(data.roles.length>=31);assert.equal(data.personnel_statuses.length,5);assert.ok(data.risks.length>=40);
  assert.ok(data.topics.length>=70);assert.ok(data.sources.length>=40);assert.ok(data.rules.length>=80);
  for(const set of [data.industries,data.roles,data.risks,data.topics,data.sources,data.rules]){
    const ids=set.map(item=>item.rule_id||item.source_id||item.topic_id||item.id);
    assert.equal(new Set(ids).size,ids.length);
  }
  const roles=new Set(data.roles.map(x=>x.id)),risks=new Set(data.risks.map(x=>x.id)),topics=new Set(data.topics.map(x=>x.topic_id)),sources=new Map(data.sources.map(x=>[x.source_id,x]));
  for(const rule of data.rules){
    rule.roles_any.forEach(id=>assert.ok(roles.has(id),`${rule.rule_id} role ${id}`));
    rule.personnel_statuses_any.forEach(id=>assert.ok(data.personnel_statuses.some(x=>x.id===id),`${rule.rule_id} personnel status ${id}`));
    [...rule.risk_tags_any,...rule.risk_tags_all,...rule.risk_tags_none].forEach(id=>assert.ok(risks.has(id),`${rule.rule_id} risk ${id}`));
    assert.ok(topics.has(rule.topic_id),`${rule.rule_id} topic`);
    rule.source_ids.forEach(id=>assert.ok(sources.has(id),`${rule.rule_id} source ${id}`));
    if(rule.requirement_level==='mandatory')assert.ok(rule.source_ids.some(id=>sources.get(id).status==='effective'),`${rule.rule_id} must have effective basis`);
  }
});

test('法规版本切换与即将实施状态正确分离',()=>{
  const expected={special_work_19:['应急管理部令第19号','2026-06-01'],gbz188_2025:['GBZ 188—2025','2026-08-01'],gb46768_2025:['GB 46768—2025','2026-05-01'],gb3608_2025:['GB 3608—2025','2026-05-01'],gb9448_2025:['GB 9448—2025','2026-08-01'],gb2894_2025:['GB 2894—2025','2026-03-01'],tsg08_2026:['TSG 08—2026','2026-05-01']};
  for(const [id,[number,date]]of Object.entries(expected)){const source=data.sources.find(x=>x.source_id===id);assert.equal(source.document_number,number);assert.equal(source.effective_date,date);assert.equal(source.status,'effective');}
  const ids=['aq3026_2026','aq3067_2026','aq3072_2026'];
  assert.deepEqual(data.aq_review,{reviewed_at:'2026-12-31',source_ids:ids});
  const regulations=JSON.parse(fs.readFileSync(path.join(root,'data/regulations.json'),'utf8')).regulations;
  for(const id of ids){
    const s=data.sources.find(s=>s.source_id===id);
    assert.equal(s.status,'effective');assert.equal(s.verified_at,data.aq_review.reviewed_at);
    assert.equal(s.effective_date,'2026-09-30');
    const nav=regulations.find(row=>row.num.replace('—','-')===s.document_number.replace('—','-'));
    assert.equal(nav.status,'现行有效');assert.equal(nav.effectiveDate,s.effective_date);
    assert.equal(nav.lastVerifiedAt,s.verified_at);assert.equal(nav.link,s.official_url);
  }
  assert.equal(data.sources.find(s=>s.source_id==='safe_production_law').verified_at,data.verified_at);
  assert.ok(!data.sources.some(s=>s.status==='upcoming' && s.effective_date<=data.aq_review.reviewed_at));
  assert.ok(data.sources.filter(x=>x.status==='best_practice').every(x=>x.source_type==='国际最佳实践'));
  for(const source of data.sources)assert.match(source.official_url,/^https:\/\//);
});

test('risk_tags_none 仅把明确不适用作为排除证据',()=>{
  const rule={industries:[],risk_tags_all:[],risk_tags_any:[],risk_tags_none:['hazchem_high_risk_unit']};
  assert.equal(matchRule(rule,profile()),true);
  assert.equal(matchRule(rule,profile({applicability:{hazchem_high_risk_unit:'unknown'}})),false);
  assert.equal(matchRule(rule,profile({risks:['hazchem_high_risk_unit']})),false);
});

test('一般与高危单位负责人学时不会同时误配',()=>{
  const general=generateMatrix(profile({roles:['principal']}),data).requirements.find(x=>x.topic_id==='principal_safety');
  assert.deepEqual(general.minimum_durations,['初次不少于32学时；每年再培训不少于12学时']);
  const highRisk=generateMatrix(profile({roles:['principal'],risks:['hazchem_high_risk_unit']}),data).requirements.find(x=>x.topic_id==='principal_safety');
  assert.deepEqual(highRisk.minimum_durations,['初次不少于48学时；每年再培训不少于16学时']);
});

test('一般与高危单位新员工学时准确区分并绑定实际岗位',()=>{
  assert.ok(!data.roles.some(x=>x.id==='newcomer'));
  const general=generateMatrix(profile({roles:['operator'],personnelStatuses:['new_hire']}),data).requirements;
  assert.ok(general.some(x=>x.topic_id==='induction_general'&&x.minimum_durations.includes('岗前安全培训不少于24学时')));
  assert.ok(!general.some(x=>x.topic_id==='induction_high_risk'));
  const highRisk=generateMatrix(profile({roles:['operator'],personnelStatuses:['new_hire'],risks:['hazchem_high_risk_unit']}),data).requirements;
  assert.ok(highRisk.some(x=>x.topic_id==='induction_high_risk'&&x.minimum_durations.includes('岗前不少于72学时；每年再培训不少于20学时')));
  assert.ok(!highRisk.some(x=>x.topic_id==='induction_general'));
});

test('有限空间按进入、监护、检测和审批角色精准匹配',()=>{
  const result=generateMatrix(profile({roles:['operator','environmental_manager','confined_space_guardian','gas_tester','permit_approver'],risks:['confined_space']}),data);
  const topics=role=>result.requirements.filter(x=>x.role_id===role).map(x=>x.topic_id);
  assert.ok(topics('operator').includes('confined_entry'));assert.ok(!topics('operator').includes('confined_guardian'));assert.ok(!topics('operator').includes('gas_testing'));
  assert.ok(topics('confined_space_guardian').includes('confined_guardian'));
  assert.ok(topics('gas_tester').includes('gas_testing'));
  assert.ok(topics('permit_approver').includes('confined_approver'));
  assert.ok(!topics('environmental_manager').some(id=>id.startsWith('confined_')));
});

test('LOTO 授权人员与受影响人员不会混淆',()=>{
  const result=generateMatrix(profile({roles:['maintenance','operator'],risks:['loto']}),data);
  const maintenance=result.requirements.filter(x=>x.role_id==='maintenance').map(x=>x.topic_id),operator=result.requirements.filter(x=>x.role_id==='operator').map(x=>x.topic_id);
  assert.ok(maintenance.includes('loto_authorized'));assert.ok(!maintenance.includes('loto_affected'));
  assert.ok(operator.includes('loto_affected'));assert.ok(!operator.includes('loto_authorized'));
});

test('环保、职业健康与特种设备链条可独立生成',()=>{
  const environmental=generateMatrix(profile({industry:'pharma',roles:['environmental_manager','wastewater_operator','hazardous_waste_manager','hazardous_waste_operator'],risks:['pollutant_permit','hazardous_waste','waste_gas_water_facility','env_emergency']}),data);
  for(const topic of ['environment_manager','pollutant_permit','pollution_facility','hazardous_waste_management','hazardous_waste_operation','environmental_emergency'])assert.ok(environmental.requirements.some(x=>x.topic_id===topic),topic);
  const health=generateMatrix(profile({roles:['occupational_health_manager','operator'],risks:['occupational_hazards','noise','ppe']}),data);
  for(const topic of ['oh_manager','occupational_health_worker','health_surveillance','hearing_conservation','ppe'])assert.ok(health.requirements.some(x=>x.topic_id===topic),topic);
  const equipment=generateMatrix(profile({roles:['special_equipment_director','forklift_driver'],risks:['special_equipment','vehicles']}),data);
  assert.ok(equipment.requirements.some(x=>x.topic_id==='special_equipment_governance'));assert.ok(equipment.requirements.some(x=>x.topic_id==='forklift'));
});

test('三个虚构案例确定性生成且无岗位主题重复',()=>{
  const cases=[profile({industry:'chemical',roles:['operator','supervisor'],risks:['chemicals','process_operation','fire_explosion','emergency']}),profile({roles:['maintenance','electrician'],risks:['loto','equipment_maintenance','temporary_power']}),profile({industry:'laboratory_rd',roles:['laboratory'],risks:['lab_risk','chemicals','occupational_hazards','hazardous_waste']})];
  for(const item of cases){const first=generateMatrix(item,data),second=generateMatrix(item,data);assert.deepEqual(first.requirements.map(x=>[x.role_id,x.topic_id,x.requirement_level,x.rule_ids]),second.requirements.map(x=>[x.role_id,x.topic_id,x.requirement_level,x.rule_ids]));assert.ok(first.requirements.length>=3);assert.equal(new Set(first.requirements.map(x=>`${x.role_id}|${x.topic_id}`)).size,first.requirements.length);}
});

test('自定义岗位防注入且页面不采集个人信息',()=>{
  assert.equal(cleanCustomRole('<img onerror=alert(1)> 公用工程'),'img onerror=alert(1) 公用工程');
  const html=fs.readFileSync(path.join(root,'tools/training-matrix.html'),'utf8');
  for(const bad of ['name="身份证"','name="手机号"','name="证件上传"','name="员工姓名"'])assert.ok(!html.includes(bad));
  assert.ok(html.includes('请勿输入真实人员'));assert.ok(html.includes('法规版本与适用边界'));assert.ok(html.includes('即将实施标准与国际实践不作为当前中国法定依据'));
});

test('页面、导出、打印与分析事件契约存在',()=>{
  const exporter=fs.readFileSync(path.join(root,'js/training-matrix-export.mjs'),'utf8'),app=fs.readFileSync(path.join(root,'js/training-matrix-app.mjs'),'utf8'),html=fs.readFileSync(path.join(root,'tools/training-matrix.html'),'utf8'),css=fs.readFileSync(path.join(root,'css/training-matrix.css'),'utf8'),analytics=fs.readFileSync(path.join(root,'js/analytics.js'),'utf8');
  for(const name of ['岗位培训矩阵','培训要求明细','年度培训计划','依据与使用说明'])assert.ok(exporter.includes(name));
  for(const field of ['最低学时','目标能力','依据层级','依据状态','实施日期','记录证据'])assert.ok(exporter.includes(field));
  assert.ok(app.includes('catalog-v0.3.json'));assert.ok(html.includes('vendor/exceljs.min.js'));assert.ok(css.includes('@media print'));assert.match(css,/@media\s*\(max-width:\s*720px\)/);
  for(const event of ['training_matrix_start','training_profile_complete','training_matrix_generated','training_excel_export','training_pdf_print','training_reset','training_toolbox_click','training_library_click'])assert.ok(analytics.includes(event));
});

test('简洁版使用三步流程、智能排序但不自动替用户确认',()=>{
  const app=fs.readFileSync(path.join(root,'js/training-matrix-app.mjs'),'utf8'),html=fs.readFileSync(path.join(root,'tools/training-matrix.html'),'utf8'),css=fs.readFileSync(path.join(root,'css/training-matrix.css'),'utf8');
  assert.equal((html.match(/class="tm-progress-step/g)||[]).length,3);
  assert.ok(html.includes('更简单的使用路径'));
  assert.ok(app.includes('const TOTAL_STEPS = 3'));
  assert.ok(app.includes('recommendedRiskIds'));
  assert.ok(app.includes('系统只调整显示顺序，不会替你判断适用性'));
  assert.ok(!app.includes('一键采用建议'));
  assert.ok(css.includes('.tm-result-matrix table { font-size: .76rem'));
});

test('普通生产岗位无专项风险也命中岗位、全员消防和全员应急基线',()=>{
  const topics=generateMatrix(profile(),data).requirements.map(x=>x.topic_id);
  for(const topic of ['job_sop','fire_all','emergency_general'])assert.ok(topics.includes(topic),topic);
  const managerTopics=generateMatrix(profile({roles:['principal']}),data).requirements.map(x=>x.topic_id);
  for(const topic of ['fire_all','emergency_general'])assert.ok(managerTopics.includes(topic),`principal ${topic}`);
});

test('企业关键属性待确认时只生成待确认底稿且不会套用一般或高危学时',()=>{
  const result=generateMatrix(profile({roles:['operator'],personnelStatuses:['new_hire'],applicability:{hazchem_high_risk_unit:'unknown'}}),data);
  assert.equal(result.document_status,'draft_pending_confirmation');
  assert.ok(result.pending_applicability.some(x=>x.id==='hazchem_high_risk_unit'));
  assert.ok(!result.requirements.some(x=>['induction_general','induction_high_risk'].includes(x.topic_id)));
});

test('维修人员加动火先确认身份，只有本人实施才产生焊接取证要求',()=>{
  const base={roles:['maintenance'],risks:['hot_work']};
  const pending=generateMatrix(profile(base),data);
  assert.ok(pending.pending_special_checks.some(x=>x.risk_id==='hot_work'));
  assert.ok(!pending.requirements.some(x=>x.topic_id==='hot_work_performer'));
  const affected=generateMatrix(profile({...base,specialWorkModes:{hot_work:'affected'}}),data);
  assert.ok(!affected.requirements.some(x=>x.topic_id==='hot_work_performer'));
  const performer=generateMatrix(profile({...base,specialWorkModes:{hot_work:'perform'}}),data);
  const requirement=performer.requirements.find(x=>x.topic_id==='hot_work_performer');
  assert.ok(requirement);assert.ok(requirement.basis_kinds.includes('statutory_qualification'));
  assert.ok(requirement.frequencies.some(x=>x.includes('有效期6年')));
});

test('普通、消防重点单位和公众聚集场所培训频次分层且与演练分列',()=>{
  const ordinary=generateMatrix(profile(),data).requirements.find(x=>x.topic_id==='fire_all');
  assert.ok(ordinary.frequencies.some(x=>x.includes('每年至少一次')));assert.ok(ordinary.drill_frequencies.length);
  const key=generateMatrix(profile({risks:['fire_key_unit']}),data).requirements.find(x=>x.topic_id==='fire_key_all');
  assert.deepEqual(key.frequencies,['每年至少一次']);assert.ok(key.drill_frequencies.some(x=>x.includes('每半年')));
  const publicPlace=generateMatrix(profile({risks:['public_gathering_place']}),data).requirements.find(x=>x.topic_id==='fire_public_all');
  assert.deepEqual(publicPlace.frequencies,['至少每半年一次']);
});

test('规则均显式记录依据性质且即将实施来源不能单独支撑当前 mandatory',()=>{
  const sourceMap=new Map(data.sources.map(x=>[x.source_id,x]));
  const allowed=new Set(['explicit_training_clause','statutory_qualification','mandatory_standard','statutory_duty_inference','enterprise_risk_control','international_practice']);
  for(const rule of data.rules){assert.ok(allowed.has(rule.basis_kind),rule.rule_id);if(rule.requirement_level==='mandatory')assert.ok(rule.source_ids.some(id=>sourceMap.get(id)?.status==='effective'),`${rule.rule_id} lacks effective source`);}
});

test('页面不再把待核验要求称为真实培训缺口',()=>{
  const html=fs.readFileSync(path.join(root,'tools/training-matrix.html'),'utf8'),app=fs.readFileSync(path.join(root,'js/training-matrix-app.mjs'),'utf8');
  assert.ok(html.includes('待核验要求清单'));assert.ok(!html.includes('培训缺口与行动清单'));
  assert.ok(app.includes('不代表已认定违法、已完成培训或存在培训缺口'));
});

test('真实 XLSX 可解析并保留适用性判定和原四个工作表',async()=>{
  const state=profile({industry:'chemical',roles:['principal','operator'],risks:['hazchem_high_risk_unit','chemicals','process_operation'],customRole:''}),result=generateMatrix(state,data),built=buildTrainingWorkbook(ExcelJS,result,data,state,'2026-08-19'),buffer=await built.workbook.xlsx.writeBuffer();
  assert.equal(Buffer.from(buffer).subarray(0,2).toString(),'PK');
  const reread=new ExcelJS.Workbook();await reread.xlsx.load(buffer);
  assert.deepEqual(reread.worksheets.map(x=>x.name),['岗位培训矩阵','培训要求明细','适用性判定','年度培训计划','依据与使用说明']);
  assert.ok(reread.getWorksheet('培训要求明细').getRow(1).values.includes('最低学时'));
  assert.ok(reread.getWorksheet('培训要求明细').getRow(1).values.includes('依据性质'));
  assert.ok(reread.getWorksheet('培训要求明细').getRow(1).values.includes('官方链接'));
  assert.equal(reread.getWorksheet('适用性判定').rowCount,keyAttributes.length+1);
  assert.ok(reread.getWorksheet('依据与使用说明').rowCount>40);assert.ok(buffer.length>12000);
});

test('检修培训保留通用要求，行业引用按条件合并，医药重大危险源与工艺单独判断',()=>{
  const results=(industry,risks)=>generateMatrix(profile({industry,roles:['operator'],risks}),data).requirements;
  for(const industry of ['manufacturing','pharma','chemical']){
    const items=results(industry,['equipment_maintenance']).filter(r=>r.topic_id==='maintenance_safety');
    assert.equal(items.length,1);
    assert.equal(items[0].requirement_level,'conditional');
    assert.ok(items[0].source_ids.includes('safe_production_law'));
    assert.equal(items[0].source_ids.includes('aq3026_2026'),industry==='chemical');
    assert.equal(items[0].source_ids.includes('aqt3034_2022'),industry==='chemical');
    assert.ok(!results(industry,[]).some(r=>r.source_ids.some(id=>data.aq_review.source_ids.includes(id))));
  }
  for(const industry of ['chemical','pharma']){
    for(const [risk,id] of [['regulated_process','aq3067_2026'],['major_hazard','aq3072_2026']]){
      const matches=results(industry,[risk]).filter(r=>r.source_ids.includes(id));
      assert.equal(matches.length,1);assert.equal(matches[0].requirement_level,'conditional');
      assert.ok(matches[0].sources.find(s=>s.source_id===id).verification_note.length>16);
    }
  }
  const transfer=generateMatrix(profile({personnelStatuses:['transferred']}),data).requirements.find(r=>r.topic_id==='job_sop');
  assert.equal(transfer.topic.title_zh,'岗位操作规程与异常处置');
  assert.ok(transfer.assessment_requirements.includes('岗位知识与实操确认'));
});

test('待实施依据到期转人工复核，未命中不影响其他底稿，状态和 Excel 一致',async()=>{
  const draft={status:'upcoming',effective_date:'2027-01-01'};
  assert.equal(reviewedSources([draft],'2026-12-31')[0].status,'upcoming');
  assert.equal(reviewedSources([draft],'2027-01-01')[0].status,'needs_review');
  assert.equal(draft.status,'upcoming');
  const stale={...data,sources:data.sources.map(s=>s.source_id==='aq3026_2026'?{...s,status:'upcoming',effective_date:'2000-01-01'}:s)};
  assert.equal(generateMatrix(profile(),stale).pending_sources.length,0);
  for(const [source,industry,status,reference] of [[data,'manufacturing','已生效','未引用'],[data,'chemical','已生效','已引用，需复核'],[stale,'chemical','企业复核','已引用，需复核']]){
    const state=profile({industry,risks:['equipment_maintenance']});
    const result=generateMatrix(state,source);
    assert.equal(result.pending_sources.length,source===stale?1:0);
    if(source===stale) assert.equal(result.document_status,'draft_pending_confirmation');
    const wb=buildTrainingWorkbook(ExcelJS,result,source,state).workbook;
    const reread=new ExcelJS.Workbook();await reread.xlsx.load(await wb.xlsx.writeBuffer());
    const rows=reread.getWorksheet('依据与使用说明').getSheetValues().filter(Boolean);
    const aq=rows.find(r=>r[1]==='化工企业设备检修作业安全规范'&&r[2]==='AQ 3026—2026');
    assert.equal(aq[7],status);assert.equal(aq[10],'2026-12-31');assert.equal(aq[11],reference);
    assert.ok(rows.some(r=>r[1]==='初始基线核验日期'&&r[2]==='2026-08-25'));
    const detail=reread.getWorksheet('培训要求明细').getSheetValues().find(r=>r?.[2]==='检维修准备、交付、试运与恢复');
    assert.equal(detail[8].includes('AQ 3026'),industry==='chemical');
    if(industry==='chemical')assert.ok(detail[11].includes(status));
  }
});

test('转岗的多条匹配原因保留完整句子，明细反馈使用当前发布版本', async () => {
  for (const rule of data.rules) assert.match(rule.reason, /[。！？]$/, rule.rule_id);
  const state = profile({personnelStatuses: ['transferred']});
  const result = generateMatrix(state, data);
  const merged = result.requirements.find(row => row.reasons.length > 1);
  assert.ok(merged);
  const {workbook} = buildTrainingWorkbook(ExcelJS, result, data, state);
  const copy = new ExcelJS.Workbook();
  await copy.xlsx.load(await workbook.xlsx.writeBuffer());
  const reasons = copy.getWorksheet('培训要求明细').getColumn(7).values;
  assert.ok(reasons.includes(merged.reasons.join('')));
  assert.ok(!reasons.some(value => /[。！？]；/.test(value)));
  const ui = fs.readFileSync(path.join(root, 'js/training-matrix-app.mjs'), 'utf8');
  assert.ok(ui.includes("item.reasons.map(escapeText).join('')"));
  assert.ok(ui.includes('toolVersion=${encodeURIComponent(data.version)}'));
  assert.ok(ui.includes('data-tool-version="${escapeText(data.version)}"'));
});
