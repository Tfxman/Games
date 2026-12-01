import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';

const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(html.includes('<html lang="ja">'),'The game must be Japanese-first.');
assert.ok(html.includes('id="stage"')&&html.includes('id="clues"'),'Core game and journal containers are missing.');
assert.ok(html.includes('const scenes=['),'Authored campaign data is missing.');
assert.equal((html.match(/\{chapter:'/g)||[]).length,11,'The rebuilt campaign must contain eleven scenes.');
assert.ok(html.includes('function choose(i)')&&html.includes('function advance()'),'Choice and progression systems are required.');
assert.ok(html.includes('function showHint()')&&html.includes('function showHelp()'),'Optional clue and glossary support are required.');
assert.ok(html.includes('state.solved.push(state.scene)')&&html.includes('localStorage.setItem(KEY'),'Puzzle completion and local saving are required.');
assert.ok(html.includes('for(let i=order.length-1;i>0;i--)')&&html.includes('Math.random()*(i+1)'),'Answer positions must be shuffled per scene.');
assert.ok(html.includes('data-answer="')&&html.includes('class="jpanswer"'),'Responses must be fixed selectable Japanese choices.');
assert.ok(html.includes('lang="ja"'),'Japanese answer content must be marked as Japanese.');
assert.ok(html.includes('narrativeTranslations[state.scene].story')&&html.includes('narrativeTranslations[state.scene].success'),'Player narration must show its English translation.');
assert.equal((html.match(/\"story\":/g)||[]).length,11,'Every scene must have a player-narration translation.');
assert.equal((html.match(/\"success\":/g)||[]).length,11,'Every scene success narration must have an English translation.');
assert.ok(html.includes('class=\"translation\" lang=\"en\"'),'Narration translations must be clearly marked as English.');
assert.ok(html.includes("esc(s.line)+'</div><div class=\"task\">"),'NPC dialogue must remain untranslated in the scene display.');
assert.ok(html.includes('if(state.solved.includes(state.scene))'),'Saved solved scenes must restore their completion state.');
assert.ok(html.includes('if(selectedMeaning)')===false,'The old inline response-translation behavior must not return.');
assert.ok(!html.includes('fetch(')&&!html.includes('XMLHttpRequest'),'The game must not make network requests.');
assert.ok(!html.includes('OPENAI_API_KEY')&&!html.includes('/api/language'),'The offline build must not require an AI service.');
assert.equal((html.match(/Math\.random\(\)/g)||[]).length,1,'Randomness is allowed only for answer-order shuffling.');

const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)].map(m=>m[1]);
assert.equal(scripts.length,1,'Expected one self-contained game script.');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'world-zero-'));
try{
  const file=path.join(tmp,'game.js');fs.writeFileSync(file,scripts[0]);
  const result=spawnSync(process.execPath,['--check',file],{encoding:'utf8'});
  assert.equal(result.status,0,'Inline JavaScript syntax error: '+result.stderr);
}finally{fs.rmSync(tmp,{recursive:true,force:true});}
console.log('WORLD ZERO immersive Japanese rebuild checks passed (11 scenes, offline, fixed-choice puzzles, save restoration, JavaScript syntax).');
