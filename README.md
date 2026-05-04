# 企业级五年财务预测模型系统

基于旧版单文件财务预测页面重构而来，现已拆分为 React + TypeScript + Vite + Tailwind CSS + Recharts 的工程化前端项目。模型内部金额单位统一为“万元”，支持展示切换为万元、百万元、亿元。

## 运行方式

```bash
npm install
npm run dev
```

如果在 Windows PowerShell 遇到 `npm.ps1` 执行策略限制，可使用：

```bash
npm.cmd install
npm.cmd run dev
```

默认地址：`http://127.0.0.1:5173`

## 构建

```bash
npm run build
```

## 项目结构

```text
src/
  App.tsx
  components/
    DashboardKPI.tsx
    ExportPanel.tsx
    FinancialCharts.tsx
    FinancialStatements.tsx
    FormulaDrawer.tsx
    NarrativePanel.tsx
    ScenarioPanel.tsx
    SensitivityAnalysis.tsx
    SidebarInputs.tsx
    ValidationPanel.tsx
  data/
    defaultInputs.ts
  model/
    assumptions.ts
    financialModel.ts
    formatters.ts
    ratios.ts
    scenarios.ts
    sensitivity.ts
    statements.ts
    validation.ts
  types/
    financial.ts
```

## 替换为真实公司数据

在左侧参数面板中替换基础收入、收入增长、业务板块、费用率、营运资本周转天数、资本开支、借款和税率等参数即可。也可以导出 JSON 模板后按同名字段批量填入真实公司假设，再通过“导入 JSON”恢复模型。

## 关键模型逻辑

- 利润表驱动资产负债表和现金流量表。
- CFO 采用间接法核心逻辑，同时输出中国现金流量表展示口径。
- 长期资产由 Capex、在建工程转固、折旧摊销和减值滚动。
- 营运资本由 DSO、DIO、DPO、合同资产、合同负债、预付款项、票据和税费等驱动。
- 净利润进入未分配利润，分红和盈余公积按归母净利润计算。
- 自动融资配平开启时，若期末现金低于最低现金余额，自动新增短期 Revolver；现金充裕时优先偿还 Revolver。
- 校验容忍误差为 0.01 万元，所有异常会在“勾稽关系核对”模块解释原因和修复建议。
