/* =====================================================================
   SITE CONTENT — edit this file to update the website.
   ---------------------------------------------------------------------
   To add a paper: copy one block in `publications`, paste it at the top
   of the list, and change the fields. Rules:
     - type:   "conference" | "journal" | "preprint"
     - badges: any of "Oral", "Short oral", "CORE A", "Under review", "Preprint"
     - authors: write markers right after the name: "*" equal contribution,
                "†" corresponding author. Your name is bolded automatically.
     - link:   DOI or URL. Leave "" if there is none (title won't be a link).
   Also update `lastUpdated` when you change anything.
   ===================================================================== */

window.SITE = {
  lastUpdated: "2026-12-02",
  me: "Latchan Chhetri",
  cv: {
    view: "https://drive.google.com/file/d/1qLDVCB0INJXtp6OPvYjrnWc_NVyiNhda/view?usp=sharing",
    download: "https://drive.google.com/uc?export=download&id=1qLDVCB0INJXtp6OPvYjrnWc_NVyiNhda"
  },

  publications: [
    // ---------- Conference papers ----------
    {
      type: "conference",
      title: "SPECTRAFORGE: Domain-Equalized Frequency-Spatial Fusion for Synthetic Dermatology Detection",
      authors: ["Aman Kumar*", "Latchan Chhetri*", "Dishant Das*"],
      venue: "IEEE International Conference on Data Science and Advanced Analytics (DSAA)",
      venueShort: "IEEE DSAA",
      year: 2026,
      badges: ["Short oral", "CORE A"],
      link: ""
    },
    {
      type: "conference",
      title: "Interpretable Solar Panel Defect Detection via Fuzzy Rule Extraction from Hierarchical Vision Models",
      authors: ["Latchan Chhetri*", "Aman Kumar*", "Dishant Das", "Palash Ghosal†"],
      venue: "Indian Conference on Computer Vision, Graphics and Image Processing (ICVGIP), ACM ICPS",
      venueShort: "ICVGIP",
      year: 2026,
      badges: [],
      link: ""
    },
    {
      type: "conference",
      title: "DDV-GNet: High-Throughput Defect Detection for Space Manufacturing via Deep Delta Gated Networks",
      authors: ["Latchan Chhetri†", "Aman Kumar"],
      venue: "IEEE Space, Aerospace and Defence Conference (SPACE)",
      venueShort: "IEEE SPACE",
      year: 2026,
      badges: ["Oral"],
      link: ""
    },
    {
      type: "conference",
      title: "Risk-Controlled Urban Change Detection: Conformal Prediction Wrappers for Provable Reliability in High-Resolution Satellite Imagery",
      authors: ["Ankona Mukherjee", "Aman Kumar", "S. Bala", "S. R. Varma", "Ayush Anand", "Hrishikesh Das", "Latchan Chhetri†"],
      venue: "ICCI 2026, BIT Mesra, Taylor & Francis",
      venueShort: "ICCI",
      year: 2026,
      badges: ["Oral"],
      link: ""
    },
    {
      type: "conference",
      title: "Attention-Enhanced Swin Transformers for Robust Brain Tumor Classification Under Patient-Level Data Splitting",
      authors: ["Latchan Chhetri†", "Ashis Datta", "Palash Ghosal"],
      venue: "IEEE Guwahati Subsection Conference (GCON)",
      venueShort: "IEEE GCON",
      year: 2026,
      badges: [],
      link: "https://doi.org/10.1109/GCON69192.2026.11648823"
    },
    {
      type: "conference",
      title: "Optimizing Deep Learning for Brain Tumor Classification: A Comparative Ablation Study of Preprocessing and Augmentation Strategies",
      authors: ["Latchan Chhetri†", "Aman Kumar"],
      venue: "IEEE Guwahati Subsection Conference (GCON)",
      venueShort: "IEEE GCON",
      year: 2026,
      badges: [],
      link: "https://doi.org/10.1109/GCON69192.2026.11649062"
    },
    {
      type: "conference",
      title: "Intrinsic Neural Firewalls for Cyber-Physical Systems: Robust Anomaly Rejection via Deep Delta Residual Overwrites",
      authors: ["R. Das†", "Latchan Chhetri", "A. Kumar", "P. Ghosal"],
      venue: "WIN 6.0",
      venueShort: "WIN 6.0",
      year: 2026,
      badges: ["Oral"],
      link: ""
    },

    // ---------- Journal (under review) ----------
    {
      type: "journal",
      title: "Delta-Rule Feature Refinement for Ambiguous Anatomical Boundaries in Mamba-Based 3D Medical Image Segmentation",
      authors: ["Dishant Das", "R. Singh", "Latchan Chhetri", "A. Pradhan", "Palash Ghosal†"],
      venue: "Computer Methods and Programs in Biomedicine (Elsevier)",
      venueShort: "CMPB",
      year: null,
      badges: ["Under review"],
      link: ""
    },

    // ---------- Preprints ----------
    {
      type: "preprint",
      title: "Slice, Subtract, Segment: Efficient 2D and Physiologically Informed 3D Brain Tumor Segmentation",
      authors: ["Latchan Chhetri*†", "Ayush Anand*"],
      venue: "bioRxiv",
      venueShort: "bioRxiv",
      year: 2026,
      badges: ["Preprint"],
      link: "https://doi.org/10.64898/2026.10.04.756528"
    },
    {
      type: "preprint",
      title: "Trust, but Verify: Epistemic Uncertainty-Gated Pseudo-Labeling for Safer Semi-Supervised Malaria Screening",
      authors: ["Aman Kumar*", "Ayush Anand*", "Latchan Chhetri*†"],
      venue: "bioRxiv",
      venueShort: "bioRxiv",
      year: 2026,
      badges: ["Preprint"],
      link: "https://doi.org/10.64898/2026.10.13.758712"
    },
    {
      type: "preprint",
      title: "DVARA: Frequency Gates for Adapting Frozen Underwater Image Enhancement Networks",
      authors: ["Aman Kumar*", "Ayush Anand*", "Latchan Chhetri*†"],
      venue: "Preprints.org",
      venueShort: "Preprints.org",
      year: 2026,
      badges: ["Preprint"],
      link: "https://doi.org/10.20944/preprints202610.1474.v1"
    }
  ],

  // Supervisor / advisor profiles (used in Experience and Evineura)
  people: {
    pal:       { name: "Prof. Umapada Pal",            url: "https://scholar.google.co.in/citations?user=2_z_CogAAAAJ" },
    shiva:     { name: "Prof. Shivakumara Palaiahnakote", url: "https://scholar.google.com/citations?user=XfpbOc4AAAAJ" },
    ghosal:    { name: "Dr. Palash Ghosal",            url: "https://scholar.google.com/citations?user=S1OTcXoAAAAJ" },
    roy:       { name: "Prof. Swalpa Kumar Roy",       url: "https://scholar.google.com/citations?user=1WVrFGwAAAAJ" },
    kaushik:   { name: "Dr. Saurabh Kaushik",          url: "https://scholar.google.com/citations?user=UBGlaXIAAAAJ" },
    jerzak:    { name: "Prof. Connor T. Jerzak",       url: "https://scholar.google.com/citations?user=8mpaH74AAAAJ" },
    singh:     { name: "Dr. Yogesh Singh",             url: "https://scholar.google.com/citations?user=9YzN-4UAAAAJ" }
  },

  // Newest first (by start date)
  experience: [
    {
      kind: "Research",
      org: "Tezpur University and University of Wisconsin–Madison",
      role: "Research Collaborator",
      when: "Sep 2026 – present",
      where: "Tezpur, India · Hybrid",
      withLabel: "With",
      people: ["roy", "kaushik"],
      points: [
        "Adapting pretrained Earth-observation foundation models for semantic segmentation and localization in satellite imagery.",
        "Setting up a multi-dataset evaluation to test how foundation-model features transfer between sensors, resolutions and regions.",
        "Reproducing recently published remote-sensing models from their released code to establish trustworthy baselines."
      ]
    },
    {
      kind: "Research",
      org: "Indian Statistical Institute (ISI), Kolkata",
      role: "Research Intern, CVPR Unit, jointly with the University of Salford, UK",
      when: "Jun 2026 – present",
      where: "Kolkata, India · Hybrid",
      withLabel: "Supervisors",
      people: ["pal", "shiva"],
      points: [
        "Recognising licence plates that are bent, buckled, torn or partly covered, where standard OCR fails on real damaged images.",
        "Benchmarked PARSeq, LPRNet, TrOCR, PaddleOCR and Qwen2.5-VL on manually verified crash-damaged plates. The vision-language model had the lowest character error rate (0.49) but read no plate fully correctly: it substituted plausible-looking characters at folds.",
        "Developing a recognition-guided method that corrects local geometry only where the remaining character evidence supports it, and returns candidates with uncertainty where it does not.",
        "Building a Blender-based synthetic generator with dense deformation, damage and visibility ground truth."
      ]
    },
    {
      kind: "Research",
      org: "AI & Global Development Lab (AIDevLab), University of Texas at Austin",
      role: "Research Assistant, Satellite AI & Causal Inference",
      when: "Jun 2026 – present",
      where: "Austin, USA · Remote",
      withLabel: "Supervisor",
      people: ["jerzak"],
      points: [
        "Studying how conformal prediction intervals for satellite-based poverty models lose coverage when moved to new regions.",
        "Wrote data loaders for International Wealth Index regression and set up baselines and coverage metrics for geographic hold-outs, such as training on African data and testing outside the continent."
      ]
    },
    {
      kind: "Research",
      org: "Sikkim Manipal Institute of Technology",
      role: "Undergraduate Research Assistant",
      when: "Jul 2025 – Jul 2026",
      where: "Sikkim, India · Onsite",
      withLabel: "Supervisor",
      people: ["ghosal"],
      points: [
        "Showed that image-level train/test splits inflate brain-tumour classification accuracy by up to 3.71%, because slices from the same patient leak between training and testing.",
        "Proposed a Swin Transformer with CBAM attention that reached 96.82% accuracy under patient-level splitting, with the smallest leakage gap of five models.",
        "Ran eight controlled preprocessing experiments on 3,064 MRI scans from 233 patients; found that skull stripping and CLAHE hurt accuracy.",
        "Guided 3+ students through experiment design, implementation and writing, leading to co-authored papers."
      ]
    },
    {
      kind: "Industry",
      org: "Soft Nexis Technology",
      role: "AI & Data Science Intern",
      when: "Jul 2025 – Aug 2025",
      where: "India · Remote",
      withLabel: "",
      people: [],
      points: [
        "Built RealVisor, a property-valuation tool using XGBoost and Random Forest regressors, deployed as a Streamlit dashboard with market-trend charts."
      ]
    }
  ],

  honors: [
    { title: "NPTEL Topper (Top 1%), Elite + Gold", detail: "Understanding Incubation and Entrepreneurship, IIT Bombay. Scored 100% among 14,010 registered candidates.", year: "2026" },
    { title: "NPTEL Topper (Top 1%), Elite + Gold", detail: "Introduction to Internet of Things, IIT Kharagpur. Scored 91% among 50,282 certified candidates.", year: "2025" },
    { title: "Oral presentations", detail: "IEEE SPACE 2026, ICCI 2026 and WIN 6.0 2026; short oral at IEEE DSAA 2026.", year: "2026" }
  ],

  service: [
    { title: "ACM ICVGIP", detail: "Indian Conference on Computer Vision, Graphics and Image Processing", year: "2026" },
    { title: "IEEE GCON", detail: "IEEE Guwahati Subsection Conference", year: "2026" },
    { title: "IEEE ROBOTHIA", detail: "Robotics and Technologies for Industrial Automation", year: "2027" },
    { title: "IEEE ICOICACS", detail: "", year: "2027" },
    { title: "WcAISR", detail: "World Conference on Autonomous Intelligent Systems & Robotics (IEEE RAS co-sponsored)", year: "2027" }
  ],

  education: [
    { school: "Sikkim Manipal Institute of Technology, Sikkim Manipal University", degree: "B.Tech, Computer Science & Engineering (AI & Data Science)", when: "2023 – 2027", note: "" },
    { school: "St. Xavier's School, West Bengal", degree: "ISC (Class XII), Science", when: "2023", note: "" }
  ]
};
