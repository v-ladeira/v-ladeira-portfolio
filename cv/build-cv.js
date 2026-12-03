// Builds Vitor Ladeira's CV (aerospace internship version) as .docx
const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, ExternalHyperlink, AlignmentType,
  TabStopType, BorderStyle, LevelFormat,
} = require('docx');

const FONT = 'Calibri';
const DARK = '1F2937';   // headings / name
const MUTED = '4B5563';  // dates, secondary text
const ACCENT = 'FF5F1F'; // International Orange rule, matches portfolio
const PAGE_W = 11906, MARGIN = 1020;          // A4, ~0.71 in side margins
const TEXT_W = PAGE_W - 2 * MARGIN;
const BODY = 22;                               // 11 pt

const run = (text, o = {}) => new TextRun({ text, font: FONT, size: BODY, color: '111827', ...o });
const link = (text, url, o = {}) => new ExternalHyperlink({ link: url, children: [run(text, { color: DARK, ...o })] });
const sep = () => run('  |  ', { color: '9CA3AF' });

const section = (title) => new Paragraph({
  spacing: { before: 170, after: 70 },
  keepNext: true,
  border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: ACCENT, space: 2 } },
  children: [run(title.toUpperCase(), { bold: true, size: 22, color: DARK, characterSpacing: 20 })],
});

// "Title — Org, place ........ dates" on one line
const entry = (title, org, dates, keepNext = true) => new Paragraph({
  spacing: { before: 90, after: 20 },
  keepNext,
  tabStops: [{ type: TabStopType.RIGHT, position: TEXT_W }],
  children: [
    run(title, { bold: true }),
    ...(org ? [run(' — ' + org, { color: '374151' })] : []),
    run('\t' + dates, { color: MUTED, italics: true }),
  ],
});

const bullet = (children) => new Paragraph({
  numbering: { reference: 'bullets', level: 0 },
  spacing: { before: 0, after: 20, line: 252 },
  children: typeof children === 'string' ? [run(children)] : children,
});

const plain = (children, o = {}) => new Paragraph({
  spacing: { before: 0, after: 30, line: 252 },
  children: typeof children === 'string' ? [run(children)] : children,
  ...o,
});

const skill = (label, text) => plain([run(label + ': ', { bold: true }), run(text)]);

const doc = new Document({
  creator: 'Vitor Ladeira',
  title: 'Vitor Ladeira — CV',
  styles: { default: { document: { run: { font: FONT, size: BODY } } } },
  numbering: {
    config: [{
      reference: 'bullets',
      levels: [{
        level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 300, hanging: 200 } }, run: { color: ACCENT } },
      }],
    }],
  },
  sections: [{
    properties: { page: { size: { width: PAGE_W, height: 16838 }, margin: { top: 850, bottom: 800, left: MARGIN, right: MARGIN } } },
    children: [
      // ---------- Header ----------
      new Paragraph({ spacing: { after: 0 }, children: [run('Vitor Ladeira', { bold: true, size: 44, color: DARK })] }),
      new Paragraph({ spacing: { after: 60 }, children: [run('Aerospace Engineering Student', { size: 24, color: ACCENT, bold: true })] }),
      plain([
        run('Guimarães, Portugal'), sep(), run('+351 917 627 714'), sep(),
        link('vitorladpt@gmail.com', 'mailto:vitorladpt@gmail.com'), sep(),
        link('linkedin.com/in/vitor-ladeira', 'https://www.linkedin.com/in/vitor-ladeira'),
      ], { spacing: { after: 10 } }),
      plain([
        run('Portfolio: ', { color: MUTED }),
        link('v-ladeira.github.io/v-ladeira-portfolio', 'https://v-ladeira.github.io/v-ladeira-portfolio/'), sep(),
        link('github.com/v-ladeira', 'https://github.com/v-ladeira'),
      ], { spacing: { after: 10 } }),
      plain([
        run('Portuguese residence permit — full right to work', { italics: true, color: MUTED }), sep(),
        run('Available for internship: June – September 2027', { italics: true, color: MUTED }),
      ]),

      // ---------- Summary ----------
      section('Summary'),
      plain('Aerospace Engineering student at Universidade do Minho with hands-on build experience in model aircraft, rocketry and autonomous robotics. Skilled in CAD (CATIA V6, SolidWorks, 3DEXPERIENCE) and FEM, with a track record of automating processes in professional roles. Seeking a summer 2027 internship in aerospace design, structures or manufacturing.', { alignment: AlignmentType.JUSTIFIED }),

      // ---------- Projects ----------
      section('Engineering Projects'),
      entry('Model Rocket with Flight Altimeter', 'Universidade do Minho, team project', '02/2026 – 06/2026'),
      bullet('Designed and built a ~320 g rocket (E12-6 motor), simulated in OpenRocket for ≥1 caliber stability.'),
      bullet('Integrated an altimeter (microSD logging) and parachute recovery; reached an estimated ~500 m apogee.'),

      entry('Autonomous Ball-Collecting Robot', 'Universidade do Minho, team project', '09/2026 – 12/2026'),
      bullet('Four-wheeled robot that collects balls in an arena while avoiding obstacles; written in C on an STM32.'),
      bullet('Sonar for obstacle detection, IR sensor for the arena border, BlackPill MCU; delivered fully working.'),

      entry('Taxiing Scale Model Aircraft (Cessna)', 'PUC Minas, team project', '07/2022 – 12/2022'),
      bullet('Converted 2D plans into a full CATIA V6 assembly, checking fit digitally before building the MDF airframe.'),
      bullet('Integrated a propeller motor, servo-actuated control surfaces and taxi lights; taxis under remote control.'),

      entry('Web Development', 'freelance and team projects', '2024 – present'),
      bullet([
        run('Built '), link('vitastiq.pt', 'https://vitastiq.pt/'), run(' solo, overhauled '),
        link('vtec.com.br', 'https://www.vtec.com.br/'), run(' and handled the AI training for '),
        link('teoricar.com.br', 'https://teoricar.com.br/'), run(' (team).'),
      ]),

      // ---------- Experience ----------
      section('Professional Experience'),
      entry('Administrative Intern', 'CREA-MG (Regional Council of Engineering), Brazil', '05/2024 – 02/2025'),
      bullet('Single-handedly digitalised ~80% of department processes, cutting time per process from ~5 h to ~30 min.'),
      bullet('Built Power Automate workflows; supported plenary sessions with procedural analysis and drafting.'),

      entry('Administrative Intern', 'Woodgrove Consultoria, Brazil', '04/2023 – 09/2023'),
      bullet('Produced the monthly Power BI dashboard and weekly management report on finance and travel data.'),
      bullet('Coordinated travel bookings, visas and insurance processes.'),

      entry('Assistant', 'Lta Viagens e Turismo (family business), Brazil', '2018 – 2021'),
      bullet('Handled corporate and personal travel bookings; produced promotional material and local travel guides.'),

      // ---------- Education ----------
      section('Education'),
      entry('B.Sc. (Licenciatura) in Aerospace Engineering', 'Universidade do Minho, Portugal', '09/2025 – present', false),
      entry('Aeronautical Engineering (transferred to UMinho)', 'PUC Minas, Brazil', '08/2022 – 06/2025', false),
      entry('High School Exchange Program (J-1)', 'Albuquerque, USA', '2021 – 2022', false),

      // ---------- Skills ----------
      section('Skills & Training'),
      skill('CAD & simulation', 'CATIA V6, SolidWorks, 3DEXPERIENCE, Autodesk Fusion (FEM), AutoCAD, OpenRocket'),
      skill('Programming & data', 'C, Python, MATLAB, Excel, Power BI, Power Automate'),
      skill('Prototyping', '3D printing, microcontrollers (STM32, Arduino), sensors, motor and servo integration'),
      skill('Training', 'ANSA — meshing for CFD/FEM; SolidWorks Intermediate (UMinho); Power BI “PBI Descobridor”'),
      skill('Languages', 'Portuguese (native), English (fluent), French (B1)  ·  Driving licence (cars)'),
    ],
  }],
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync(process.argv[2] || 'VL_CV_26Q4_ENG.docx', buf);
  console.log('written');
});
