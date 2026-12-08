import {STORES,DB_VERSION} from './database.js';
import {validateBackup} from './domain.js';
const wait=tx=>new Promise((ok,no)=>{tx.oncomplete=ok;tx.onabort=()=>no(tx.error||Error('Transaction aborted'));tx.onerror=()=>no(tx.error);});
export async function exportBackup(db){const names=Object.keys(STORES),tx=db.transaction(names,'readonly'),finished=wait(tx),records={};await Promise.all(names.map(n=>new Promise((ok,no)=>{const r=tx.objectStore(n).getAll();r.onsuccess=()=>{records[n]=r.result;ok();};r.onerror=()=>no(r.error);})));await finished;return {format:'take-my-meds-backup',version:1,schemaVersion:DB_VERSION,exportedAt:Date.now(),records};}
export async function restoreBackup(db,data){const names=Object.keys(STORES),result=validateBackup(data,names);if(!result.ok)throw Error(result.error||'Backup validation failed');const tx=db.transaction(names,'readwrite');for(const n of names){const s=tx.objectStore(n);s.clear();for(const row of data.records[n])s.put(row);}await wait(tx);}
