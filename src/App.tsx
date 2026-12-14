export default function App() {
  return (
    <main className="app-shell">
      <p className="eyebrow">16 份測驗 · 全部廣東話 · 憑直覺揀就得</p>
      <h1>
        想知自己係
        <br />
        邊種人？
      </h1>
      <p className="intro">
        歡迎返嚟！我哋會逐步將原本嘅測驗平台搬到新架構。
        原有題目同結果文案會以舊版 HTML 為準。
      </p>
      <section className="notice" aria-live="polite">
        <strong>第一階段 · 專案骨架</strong>
        <p>而家先建立好程式結構，下一步會搬入原有測驗資料同計分邏輯。</p>
      </section>
    </main>
  );
}
