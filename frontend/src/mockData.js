export const mockPublications = [
  {
    id: 1,
    year: 2024,
    title: "Physics-informed neural networks for full-waveform inversion in complex geological settings",
    authors: "Felipe Rincón, et al.",
    venue: "Geophysical Journal International",
    pdfUrl: null,
    codeUrl: null,
    dataUrl: null,
    publisherUrl: "#"
  },
  {
    id: 2,
    year: 2024,
    title: "Joint inversion of seismic and electrical resistivity data using cross-gradient constraints",
    authors: "Felipe Rincón, et al.",
    venue: "Journal of Applied Geophysics",
    pdfUrl: "#",
    codeUrl: null,
    dataUrl: null,
    publisherUrl: "#"
  },
  {
    id: 3,
    year: 2023,
    title: "Autodifferentiation-based full-waveform inversion for subsurface imaging",
    authors: "Felipe Rincón, et al.",
    venue: "IEEE Transactions on Geoscience and Remote Sensing",
    pdfUrl: "#",
    codeUrl: "#",
    dataUrl: null,
    publisherUrl: "#"
  },
  {
    id: 4,
    year: 2023,
    title: "Distributed acoustic sensing for near-surface characterization",
    authors: "Felipe Rincón, et al.",
    venue: "Geophysics",
    pdfUrl: null,
    codeUrl: null,
    dataUrl: "#",
    publisherUrl: "#"
  },
  {
    id: 5,
    year: 2022,
    title: "Advances in electrical resistivity tomography for groundwater exploration",
    authors: "Felipe Rincón, et al.",
    venue: "Water Resources Research",
    pdfUrl: "#",
    codeUrl: null,
    dataUrl: null,
    publisherUrl: "#"
  }
];

export const researchAreas = [
  {
    id: 1,
    title: "Full-Waveform Inversion (FWI)",
    description: "Advanced imaging techniques using complete waveform data for high-resolution subsurface characterization.",
    relatedPapers: [1, 3]
  },
  {
    id: 2,
    title: "Electrical Resistivity Tomography (ERT)",
    description: "Non-invasive geophysical method for subsurface electrical property mapping and groundwater studies.",
    relatedPapers: [2, 5]
  },
  {
    id: 3,
    title: "Joint Inversion",
    description: "Integrated analysis of multiple geophysical datasets to reduce ambiguity and improve resolution.",
    relatedPapers: [2]
  },
  {
    id: 4,
    title: "Cross-Gradient Regularization",
    description: "Coupling different geophysical methods through structural similarity constraints.",
    relatedPapers: [2]
  },
  {
    id: 5,
    title: "Autodiff & PyTorch",
    description: "Leveraging automatic differentiation and deep learning frameworks for geophysical inversions.",
    relatedPapers: [3, 1]
  },
  {
    id: 6,
    title: "Distributed Acoustic Sensing (DAS)",
    description: "Emerging fiber-optic technology for high-density seismic monitoring and subsurface imaging.",
    relatedPapers: [4]
  }
];

export const projects = [
  {
    id: 1,
    title: "PyFWI",
    description: "Open-source Python framework for full-waveform inversion using PyTorch and automatic differentiation.",
    tags: ["Python", "PyTorch", "FWI", "Optimization"],
    link: "#"
  },
  {
    id: 2,
    title: "JointInvert",
    description: "Multi-physics joint inversion toolkit with cross-gradient constraints for seismic and electromagnetic data.",
    tags: ["Joint Inversion", "Cross-gradient", "Python"],
    link: "#"
  },
  {
    id: 3,
    title: "ERT-Toolkit",
    description: "Comprehensive electrical resistivity tomography processing and inversion software.",
    tags: ["ERT", "Groundwater", "Geophysics"],
    link: "#"
  },
  {
    id: 4,
    title: "PINN-Geophysics",
    description: "Physics-informed neural networks for solving inverse problems in geophysical imaging.",
    tags: ["Machine Learning", "PINNs", "Deep Learning"],
    link: "#"
  }
];

export const personalInfo = {
  name: "Felipe Rincón",
  title: "Geophysicist",
  subtitle: "FWI · ERT · Joint inversion · PINNs",
  mission: "Developing advanced computational methods for subsurface imaging through integration of geophysical data, machine learning, and scientific computing.",
  bio: "Felipe Rincón is a geophysicist specializing in full-waveform inversion (FWI), electrical resistivity tomography (ERT), and ML-aided joint inversion. His research focuses on integrating multiple geophysical methods using cross-gradient regularization and physics-informed neural networks. He develops open-source tools leveraging modern scientific computing frameworks like PyTorch for geophysical inverse problems.",
  email: "[email protected]",
  social: {
    scholar: "https://scholar.google.com/citations?user=NzaaqDUAAAAJ&hl=en&oi=sra",
    github: "#",
    linkedin: "#",
    orcid: "#"
  }
};