import { useMemo, useState } from 'react';
import { Monster } from './domain/monsters/Monster';
import { MonsterFactory } from './domain/monsters/MonsterFactory';
import type { MonsterType } from './domain/monsters/MonsterFactory';
import type { Element } from './domain/elements';
import { simulateTurn } from './domain/battle';

type NewMonsterForm = {
  name: string; type: MonsterType; element: Element; maxHP: number; base: number;
};

export default function App() {
  const [monsters, setMonsters] = useState<Monster[]>([]);
  const [log, setLog] = useState<string[]>([]);
  const [aIndex, setAIndex] = useState(0);
  const [bIndex, setBIndex] = useState(1);
  const canFight = monsters.length >= 2 && aIndex !== bIndex;

  const addMonster = (f: NewMonsterForm) => {
    const m = MonsterFactory.create(f.type, {
      name: f.name || 'NoName',
      element: f.element,
      maxHP: f.maxHP,
      base: f.base
    });
    setMonsters(prev => [...prev, m]);
  };

  const removeMonster = (i: number) => {
    const cp = [...monsters];
    cp.splice(i, 1);
    setMonsters(cp);
    setLog([]);
  };

  const doTurn = () => {
    const a = monsters[aIndex];
    const b = monsters[bIndex];
    const lines = simulateTurn(a, b);
    setLog(prev => [...prev, ...lines]);
    setMonsters([...monsters]);
  };

  const resetHP = () => {
    monsters.forEach(m => m.reset());
    setMonsters([...monsters]);
    setLog([]);
  };

  const opts = useMemo(
    () => monsters.map((m, i) => ({ i, label: `${i}. ${m.getName()} (${m.getHP()} HP)` })),
    [monsters]
  );

  return (
    <div className="page">
      {/* Header */}
      <header className="site-header">
        <div className="site-brand">
          <span className="dot" />
          <span className="brand-text">RPG Bestiary</span>
        </div>
        <nav className="site-nav">
          <a>Home</a>
          <a>Bestiary</a>
          <a>Battle</a>
        </nav>
      </header>

      <main className="container">
        <section className="hero">
          <h1>RPG Bestiary</h1>
          <p className="muted">จัดการข้อมูลมอนสเตอร์และจำลองการต่อสู้แบบ 1 เทิร์น</p>
        </section>

        <section className="card">
          <h2>เพิ่มมอนสเตอร์</h2>
          <AddForm onAdd={addMonster} />
        </section>

        <section className="card">
          <h2>รายการมอนสเตอร์</h2>
          {monsters.length === 0 && <div className="muted">ยังไม่มีข้อมูล</div>}
          <div className="list">
            {monsters.map((m, i) => (
              <div className="card" key={i}>
                <div className="row between">
                  <div>
                    <div className="title">{m.getName()}</div>
                    <div className="badge">HP: {m.getHP()} / {m.getMaxHP()}</div>
                  </div>
                  <button onClick={() => removeMonster(i)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="card">
          <h2>จำลองการต่อสู้ (1 เทิร์น)</h2>
          <div className="row wrap gap">
            <select value={aIndex} onChange={e => setAIndex(Number(e.target.value))}>
              {opts.map(o => <option key={o.i} value={o.i}>{o.label}</option>)}
            </select>
            <span style={{ alignSelf: 'center' }}>vs</span>
            <select value={bIndex} onChange={e => setBIndex(Number(e.target.value))}>
              {opts.map(o => <option key={o.i} value={o.i}>{o.label}</option>)}
            </select>
            <button className="primary" disabled={!canFight} onClick={doTurn}>Simulate Turn</button>
            <button onClick={() => setLog([])}>Clear Log</button>
            <button onClick={resetHP}>Reset HP</button>
          </div>
          <pre className="log">{log.join('\n')}</pre>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div>© {new Date().getFullYear()} RPG Bestiary</div>
        <div className="muted">Demo for OOP coursework</div>
      </footer>
    </div>
  );
}

function AddForm({ onAdd }: { onAdd: (f: NewMonsterForm) => void }) {
  const [name, setName] = useState('');
  const [type, setType] = useState<MonsterType | ''>('');
  const [element, setElement] = useState<Element | ''>('');
  const [maxHP, setMaxHP] = useState<number | ''>('');
  const [base, setBase] = useState<number | ''>('');

  const isValid =
    name.trim().length > 0 &&
    type !== '' &&
    element !== '' &&
    typeof maxHP === 'number' && maxHP > 0 &&
    typeof base === 'number' && base >= 0;

  const handleAdd = () => {
    if (!isValid) return;
    onAdd({
      name: name.trim(),
      type: type as MonsterType,
      element: element as Element,
      maxHP: maxHP as number,
      base: base as number,
    });
    setName('');
    setType('');
    setElement('');
    setMaxHP('');
    setBase('');
  };

  return (
    <div className="form grid">
      <div className="field">
        <label>ชื่อมอนสเตอร์ <span className="req">*</span></label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="เช่น Goblin"
        />
      </div>

      <div className="field">
        <label>ประเภท (Type) <span className="req">*</span></label>
        <select value={type} onChange={(e) => setType(e.target.value as MonsterType | '')}>
          <option value="" disabled>— เลือกประเภท —</option>
          <option value="basic">Basic</option>
          <option value="dragon">Dragon</option>
          <option value="undead">Undead</option>
          <option value="beast">Beast</option>
          <option value="giant">Giant</option>
        </select>
      </div>

      <div className="field">
        <label>ธาตุ (Element) <span className="req">*</span></label>
        <select value={element} onChange={(e) => setElement(e.target.value as Element | '')}>
          <option value="" disabled>— เลือกธาตุ —</option>
          <option value="neutral">Neutral</option>
          <option value="fire">Fire</option>
          <option value="ice">Ice</option>
          <option value="holy">Holy</option>
          <option value="dark">Dark</option>
        </select>
      </div>

      <div className="field">
        <label>Max HP <span className="req">*</span></label>
        <input
          type="number"
          min={1}
          value={maxHP}
          onChange={(e) => setMaxHP(e.target.value === '' ? '' : Number(e.target.value))}
          placeholder="เช่น 100"
        />
      </div>

      <div className="field">
        <label>Base Dmg <span className="req">*</span></label>
        <input
          type="number"
          min={0}
          value={base}
          onChange={(e) => setBase(e.target.value === '' ? '' : Number(e.target.value))}
          placeholder="เช่น 10"
        />
      </div>

      <div className="actions">
        <button
          className="primary"
          onClick={handleAdd}
          disabled={!isValid}
          title={!isValid ? 'กรอกข้อมูลให้ครบก่อน' : 'เพิ่มมอนสเตอร์'}
        >
          Add
        </button>
      </div>
    </div>
  );
}
