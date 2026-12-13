import React from 'react';
export default function ProfileContextView({context,changed=false}){
 if(!context)return <p>Recording has no saved profile context (legacy or raw import).</p>;
 const labels=['Roll','Pitch','Yaw'];
 return <details><summary>Recorded starting profile · {context.name||'Unnamed'}</summary><p>{context.engine} · {context.mode} · throttle mid {context.mid} / expo {context.expo}</p>{changed&&<p className="notice">Profile parameters changed during this recording. Values below describe the start only.</p>}<table><thead><tr><th>Axis</th><th>Center</th><th>Max</th><th>Expo</th><th>P</th><th>I</th><th>D</th><th>FF</th></tr></thead><tbody>{labels.map((a,i)=><tr key={a}><td>{a}</td>{[...context.rates[i],...context.pid[i]].map((v,j)=><td key={j}>{v??'—'}</td>)}</tr>)}</tbody></table><p>Reference settings, not measured response or calibrated gains.</p></details>;
}
