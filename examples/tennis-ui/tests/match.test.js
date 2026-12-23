import test from 'node:test';import assert from 'node:assert/strict';
import {newMatch,award,scoreLabels,situation,stats} from '../src/match.js';
test('tennis sequence 0,15,30,40 and winner',()=>{let s=newMatch();for(const v of ['15','30','40']){s=award(s,0);assert.equal(scoreLabels(s)[0],v)}assert.equal(situation(s),'MATCH POINT');s=award(s,0);assert.equal(s.winner,0);assert.deepEqual(s.points,[4,0]);assert.equal(award(s,1),s)});
test('deuce, advantage, return and opponent victory',()=>{let s=newMatch('game','deuce');assert.equal(situation(s),'DEUCE');s=award(s,0);assert.deepEqual(scoreLabels(s),['AD','40']);s=award(s,1);assert.equal(situation(s),'DEUCE');s=award(award(s,1),1);assert.equal(s.winner,1)});
test('tie break needs two point lead',()=>{let s=newMatch('tiebreak','deuce');s=award(s,0);assert.equal(s.winner,null);s=award(s,1);assert.equal(s.winner,null);s=award(award(s,0),0);assert.equal(s.winner,0);assert.deepEqual(s.points,[9,7])});
test('preset not inflated in demo statistics',()=>{let s=newMatch('game','match-point');s=award(s,0);assert.deepEqual(stats(s),{won:1,lost:0,total:1});assert.equal(s.winner,0)});
test('invalid and postgame scoring cannot mutate state',()=>{let s=newMatch();assert.equal(award(s,3),s);s=newMatch('game','opponent-point');s=award(s,1);assert.equal(s.winner,1);assert.equal(award(s,0),s)});
