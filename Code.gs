const TAB_SETUP = 'Setup';
const TAB_VERSIONS = 'Versions';
const TAB_LOG = 'Assignments';
const TAB_SEQUENCE = 'Counterbalancing';
function onOpen(){SpreadsheetApp.getUi().createMenu('Survey Version Balancer').addItem('Check configuration','checkConfiguration').addToUi();}
function getBook_(){return SpreadsheetApp.getActiveSpreadsheet();}
function getConfig_(){
 const book=getBook_();const setupSheet=book.getSheetByName(TAB_SETUP);
 const versionsSheet=book.getSheetByName(TAB_VERSIONS);
 const log = book.getSheetByName(TAB_LOG);
 const sequenceSheet = book.getSheetByName(TAB_SEQUENCE);
 if (!setupSheet || !versionsSheet || !sequenceSheet || !log) throw new Error('Required tabs: Setup, Versions, Assignments.');
 const settings={};setupSheet.getDataRange().getDisplayValues().slice(1).forEach(row=>{if(row[0])settings[row[0].trim()]=row[1]||'';});
 const versions=[];versionsSheet.getDataRange().getDisplayValues().slice(1).forEach((row,i)=>{
 const name=(row[0]||'').trim(),url=(row[1]||'').trim();if(!name&&!url)return;
 if(!name||!url||!/^https:\/\/[^\s]+$/i.test(url))throw new Error('Invalid Versions row '+(i+2));
 versions.push({name,url});});
 if(versions.length<2)throw new Error('At least two versions required.');
 const method=(settings['Assignment method']||'Sequential').trim();
 if(!['Sequential','Custom'].includes(method))throw new Error('Assignment method must be Sequential or Custom.');
 const byName=new Map(versions.map(v=>[v.name,v]));
 if(byName.size!==versions.length)throw new Error('Version names must be unique.');
 let cycle=versions.map(v=>({version:v,notes:''}));
 if(method==='Custom'){
 cycle=[];
 sequenceSheet.getDataRange().getDisplayValues().slice(1).forEach((row,i)=>{
 const position=(row[0]||'').trim(),name=(row[1]||'').trim(),notes=(row[2]||'').trim();
 if(!position&&!name&&!notes)return;
 if(position!==String(cycle.length+1))throw new Error('Counterbalancing row '+(i+2)+': invalid position');
 if(!byName.has(name))throw new Error('Counterbalancing row '+(i+2)+': unknown version '+name);
 cycle.push({version:byName.get(name),notes});
 });
 if(cycle.length<2)throw new Error('Custom mode requires at least two positions.');
 }
 return {settings, versions, log, method, cycle};
}
function checkConfiguration(){try{const c=getConfig_();SpreadsheetApp.getUi().alert('Configuration OK: '+c.cycle.length+' positions.');}catch(e){SpreadsheetApp.getUi().alert(e.message);}}
function doGet(){const t=HtmlService.createTemplateFromFile('Index');try{t.settings=getConfig_().settings;t.error='';}catch(e){t.settings={};t.error=e.message;}return t.evaluate().setTitle('Survey');}
function assignSurvey(){const lock=LockService.getScriptLock();lock.waitLock(30000);try{
 const config=getConfig_(),log=config.log,last=log.getLastRow();
 const previous=last>1?Number(log.getRange(last,1).getValue()):0;
 if(!Number.isSafeInteger(previous)||previous<0)throw new Error('Invalid last assignment number');
 const number=previous+1;
 const cyclePosition=(number-1)%config.cycle.length;
 const selected=config.cycle[cyclePosition];
 log.appendRow([number, new Date(), selected.version.name, selected.version.url, config.method, cyclePosition+1, selected.notes]);SpreadsheetApp.flush();
 return {number, name: selected.version.name, url: selected.version.url};
}finally{lock.releaseLock();}}
