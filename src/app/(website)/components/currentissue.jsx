import Image from "next/image";
import Link from "next/link";

function CurrentIssue() {
  const articles = [
    {
      id: 1,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5370-5385",
      image: "/issues/article1.jpg",
      title:
        "Soapnut Mediated Silver Nanoparticles for Enhanced Metal Ion Sensing and Antibacterial Action",
      authors:
        "Sonali S. Davang, Varsha P. Sopnur, Sayali S. Patil, Kiran S. Dhanavade, Shivanand B. Teli, Swati K. Patil, K. M. Garadkar",
      doi: "https://mahendrapublications.com/Document/MP039273.pdf",
      description:
        "The successful preparation of silver nanoparticles (AgNPs) using Sapindus mukorossi (soapnut) fruit pericarp extract is ecofriendly and low-cost. The natural soapnut acts as a stabilizing and capping agent. The prepared AgNPs were employed to investigate metal ion sensing and antibacterial action...",
    },

    {
      id: 2,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5386-5407",
      image: "/issues/article2.jpg",
      title:
        "Advanced Multi-Stage Reactor Design for Optimized Wastewater Treatment Using PVA Gel Beads and Pumice Stones: A Hybrid Bioreactor Approach",
      authors: "Neelam W. Chorey, Shantanu N. Pawar",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5386-5407",
      description:
        "The process of wastewater treatment is one of the most serious environmental issues. This research evaluates the performance and sustainability of a hybrid bioreactor system using PVA gel beads and pumice stones as bio-carriers...",
    },

    {
      id: 3,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5408-5419",
      image: "/issues/article3.jpg",
      title:
        "Preparation, Characterization and Evaluation of Antioxidant, Anti-Inflammatory and Anti-Cancer Properties of Hesperidin Conjugated Iron Oxide Nanoparticles",
      authors:
        "Abiramy N., Neveda T. R. S., Deepa Rani B., Janani R. K., Premeela S., Nimithap K., Nagarajan",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5408-5419",
      description:
        "Hesperidin conjugated iron oxide nanoparticles were synthesized and evaluated for antioxidant and anti-inflammatory properties. The study highlights improved biomedical potential despite solubility challenges...",
    },

    {
      id: 4,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5420-5430",
      image: "/issues/article4.jpg",
      title:
        "A Sophisticated Non-Linear Feature Extraction Method for Lung Cancer Data Feature Extraction Using Uniform Manifold Approximation and Projection",
      authors: "N. Malathi, A. Prakash",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5420-5430",
      description:
        "Dimensionality reduction is crucial in medical data mining, especially for predictive analytics in lung cancer diagnosis. This study proposes an effective feature extraction technique improving accuracy and computational efficiency...",
    },

    {
      id: 5,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5431-5445",
      image: "/issues/article5.jpg",
      title:
        "Analysis and Design of G+9 Reinforced Cement Concrete Building with and without Floating Column in Seismic Zone III",
      authors: "Raksha S. Khandare, Aditya R. Deshmukh, Swapnil Kamkar",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5431-5445",
      description:
        "Modern high-rise structures frequently employ open ground floors. This research examines seismic performance of G+9 reinforced concrete frames with and without floating columns using STAAD Pro...",
    },

    {
      id: 6,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5446-5487",
      image: "/issues/article6.jpg",
      title:
        "A Review on Myco-Synthesized Nanoparticles as Natural Nanomedicine: Exploring Antimicrobial and Anticancer Potentials",
      authors: "Chinnasamy Ragavendran",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5446-5487",
      description:
        "Nanoparticles derived from mushrooms have gained attention due to their special qualities and ecofriendly synthesis routes. This review focuses on antimicrobial and anticancer properties of myco-synthesized nanoparticles...",
    },
    {
      id: 7,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5488-5502",
      image: "/issues/article7.jpg",
      title:
        "Biodegradable Plastic Production from Chitin and Chitosan of Crab Shell Waste with PEG as Blending Agent",
      authors: "R. Sri Durga Devi, Anitha Subash, A. Shobana",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5488-5502",
      description:
        "Globally, it is estimated that approximately 5 to 8 million tons of crab shell waste are produced every year. Crab shell contains valuable substances including chitin, chitosan, proteins and calcium carbonate which can be extracted and utilized in various industries...",
    },

    {
      id: 8,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5503-5512",
      image: "/issues/article8.jpg",
      title:
        "Biowaste-Based Optimization of Amylase Production from Bacillus subtilis: A Sustainable Approach",
      authors:
        "S. Tanuja, Ceema Varghese, S. Sozhamadevi, N. Aravindha Babu, P. Saranraj, K. Vijay, Archana Behera, Mukesh Kumar Dharmalingam",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5503-5512",
      description:
        "The increasing need for eco-friendly and cost-effective enzyme production has driven interest in using agricultural and biowaste materials as fermentation substrates. This study optimized amylase production from Bacillus subtilis using biowaste...",
    },

    {
      id: 9,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5513-5520",
      image: "/issues/article9.jpg",
      title:
        "Emerging Pathogen in the ICU: Sphingomonas paucimobilis Bloodstream Infections in a South Indian Tertiary Care Hospital",
      authors:
        "Niveditha Mohan Kumar, Yamini Anandan, K. Nagarajan, T. Selvakumar",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5513-5520",
      description:
        "Sphingomonas paucimobilis is an emerging opportunistic pathogen with increasing relevance in hospital-acquired infections. This study investigates bloodstream infections in ICU settings of a tertiary care hospital in Tamil Nadu, India...",
    },

    {
      id: 10,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5521-5551",
      image: "/issues/article10.jpg",
      title:
        "Impact of Fly Ash, Alccofine, and Machine Learning Approaches on the Behaviour of Geopolymer Concrete",
      authors: "Sayali A. Batule, Bhushan H. Shinde",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5521-5551",
      description:
        "The study focuses on how fly ash and alccofine influence the mechanical properties, workability and durability of geopolymer concrete. A systematic comparison using machine learning models is presented to evaluate performance...",
    },

    {
      id: 11,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5552-5563",
      image: "/issues/article11.jpg",
      title:
        "Secure Layered Encryption with Number-Theoretic Keys: A Duo-Triple Approach",
      authors: "S. Shanmuga Priya, G. Janaki",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5552-5563",
      description:
        "This article presents a novel encryption scheme combining number-theoretic keys with layered cryptographic techniques. The proposed Duo-Triple approach enhances data security and resistance against cryptographic attacks...",
    },

    {
      id: 12,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5564-5592",
      image: "/issues/article12.jpg",
      title:
        "Effectiveness of Machine Learning Techniques in Fake News Detection: A Systematic Review Analysis",
      authors:
        "V. Sai Sriduythi, V. Janakiraman, C. Ruba Viknesh, V.S.G. Yachendra",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5564-5592",
      description:
        "This paper compares traditional and advanced machine learning models such as Naive Bayes, SVM, Decision Trees, Random Forest, XGBoost, AdaBoost and deep learning techniques for detecting fake news. Performance metrics including accuracy and precision are analyzed...",
    },
    {
      id: 13,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5593-5601",
      image: "/issues/article13.jpg",
      title:
        "Effect of Electron Beam Irradiation on Microstructure, Physico-Chemical Properties and Bioactive Content of Peanut (Arachis hypogaea)",
      authors:
        "S. Muthupoongodi P., Senthilkumar R., Umamaheswari S., Balakumar",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5593-5601",
      description:
        "Peanut (Arachis hypogaea) belongs to the legume family and is known for its health benefits. This study investigates the impact of electron beam irradiation on peanut kernels, focusing on microstructure, physicochemical properties and bioactive content...",
    },

    {
      id: 14,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5602-5616",
      image: "/issues/article14.jpg",
      title:
        "Spatiotemporal Analysis of Land Use and Land Cover Changes in Haridwar District, India (2008–2023) Using SVM-Based Geospatial Techniques",
      authors:
        "Anukriti Sharma, Nitin Mishra, Laxmi Narayan Thakural, Keerat Kumar Gupta, Sandeep Kumar, Mohammad Suhail Meer, Mukesh Pannenselvam",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5602-5616",
      description:
        "Monitoring land use and land cover (LULC) dynamics is essential for sustainable land management. This study analyzes spatiotemporal transformations in Haridwar district using multi-temporal Landsat imagery and Support Vector Machine (SVM) classification...",
    },

    {
      id: 15,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5617-5632",
      image: "/issues/article15.jpg",
      title:
        "Removal of Chromium (VI) and Nigrosine Dye Employing Silver Nanoparticles Embedded in Biochar",
      authors:
        "Vanaja Mahendran, Sivakavinasean Minalkodi, Satheesha Subbahaj, Rajeshkumar Dhanusman, Annadurai Gurusamy",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5617-5632",
      description:
        "This study explores the synthesis of green silver nanoparticles (AgNPs) and their incorporation into biochar derived from coconut coir waste. The research demonstrates efficient elimination of hexavalent chromium and dye contaminants from aqueous solutions...",
    },

    {
      id: 16,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5633-5646",
      image: "/issues/article16.jpg",
      title:
        "A Privacy-Preserving Multimodal Biometric Authentication System with Template Security",
      authors: "Swimpy Pahuja, Navdeep Goel",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5633-5646",
      description:
        "With the widespread use of biometrics in identity authentication systems, securing biometric templates has become crucial. This paper proposes a privacy-preserving multimodal biometric system enhancing template security and user privacy...",
    },

    {
      id: 17,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5647-5656",
      image: "/issues/article17.jpg",
      title:
        "Peripheral CD4+ T-Cell Levels as a Predictor of Urinary Tract Infection Susceptibility in Naga Tribal Populations of Nagaland, India",
      authors:
        "M. Shanmugam, Magdalene Kiewhuo, K. Kumar, M. Thirunavukkarasu, J. Jayakumar, R. Nandakumar",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5647-5656",
      description:
        "Urinary tract infections (UTIs) represent a major public health concern worldwide. This cross-sectional study assesses CD4+ T-cell levels as a predictive marker for UTI susceptibility among tribal populations in Nagaland, India...",
    },

    {
      id: 18,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5657-5674",
      image: "/issues/article18.jpg",
      title:
        "Outcome-based Education with GAPC 4.0 and Practical Significance of COs and POs",
      authors: "R. V. Mahendra Gowda",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5657-5674",
      description:
        "Education 4.0 using revised Bloom’s Taxonomy emphasizes Outcome-based Education (OBE). This study discusses practical implementation of Course Outcomes (COs) and Program Outcomes (POs) aligned with Graduate Attributes under GAPC 4.0 framework...",
    },
    {
      id: 19,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5675-5698",
      image: "/issues/article19.jpg",
      title:
        "Screening and Validation of Chalcone and Chalcone Derivatives against Lung Cancer Target Protein Anaplastic Lymphoma Kinase (ALK) Using Molecular Modeling Approach",
      authors: "P. Senthilkumar R., Thirumalaisamy R., Selvakumar",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5675-5698",
      description:
        "Using extensive in-silico analysis, the current study explores chalcone and its synthetic derivatives (CD1–CD15) as possible anticancer agents against lung cancer target protein ALK. Molecular docking revealed strong binding affinities, with CD12 showing the highest docking score...",
    },

    {
      id: 20,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5699-5713",
      image: "/issues/article20.jpg",
      title:
        "Effect of Sinusoidal Heating on Buoyant Convection Flow of Micropolar Liquid in a Chamber",
      authors: "C. Manjula, V. Sivakumar, S. Sivasankaran",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5699-5713",
      description:
        "The present study numerically investigates the influence of sinusoidal thermal boundary conditions imposed on the sidewalls of a square chamber on natural convection flow and heat transfer of a micropolar fluid...",
    },

    {
      id: 21,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5714-5737",
      image: "/issues/article21.jpg",
      title:
        "Therapeutic Potential of Antimicrobial Peptides Against Dental Pathogens: A Review",
      authors: "Manikandan Janani M., Maghimaa R., Rajamanickam Usha",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5714-5737",
      description:
        "Bacterial infections are becoming increasingly difficult to treat due to rising antimicrobial resistance. This review discusses the therapeutic potential of antimicrobial peptides (AMPs) derived from bacteria, plants, animals and milk proteins as alternatives to conventional antibiotics...",
    },

    {
      id: 22,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5738-5752",
      image: "/issues/article22.jpg",
      title:
        "Edge-Assisted Privacy-Preserving Data Aggregation in Vehicular Ad Hoc Networks",
      authors: "Jyoti Sunil More, Reena Lokare, Vaishali V. Bodade",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5738-5752",
      description:
        "Vehicular Ad Hoc Networks (VANETs) are fundamental to intelligent transportation systems. This paper proposes an edge-assisted privacy-preserving data aggregation mechanism to ensure real-time responsiveness, data security and user privacy...",
    },

    {
      id: 23,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5753-5763",
      image: "/issues/article23.jpg",
      title:
        "Performance Analysis on Intrusion Detection System using Fuzzy Neural Network Approach",
      authors: "V. Selvakumaran, R. Anandan",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5753-5763",
      description:
        "As the complexity of cyber-attacks and network environments increases, the need for sophisticated intrusion detection systems becomes critical. This study presents a fuzzy neural network-based approach to improve IDS performance compared with traditional machine learning algorithms...",
    },

    {
      id: 24,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5764-5776",
      image: "/issues/article24.jpg",
      title:
        "Sustainable Immobilization of Commercial Pectinase in Polyvinyl Alcohol-Alginate Hydrogel Beads for Stable and Reusable Biocatalysts",
      authors:
        "Anil R. Shet, Sharanappa Achappa, Laxmikant R. Patil, Veeranna S. Hombalimath",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5764-5776",
      description:
        "Pectinase enzymes play a vital role in food and biotechnology industries, but their direct use is limited by poor reusability and stability. This study focuses on immobilizing commercial pectinase using polyvinyl alcohol and sodium alginate matrix to enhance operational efficiency...",
    },
    {
      id: 25,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5777-5795",
      image: "/issues/article25.jpg",
      title:
        "Performance Analysis of Machine Learning Regressors for Sheet Metal Defect Prediction on the Deep Drawing and Cutting Simulations (DDACS) Dataset",
      authors: "Jinit Kamleshbhai Barot, Dilipkumar S. Patel",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5777-5795",
      description:
        "Accurate defect prediction is vital for cost-effective sheet metal design. This study evaluates multiple machine learning regression models using the DDACS dataset to predict forming defects such as thinning, wrinkling, and equivalent plastic strain (EPS)...",
    },

    {
      id: 26,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5796-5805",
      image: "/issues/article26.jpg",
      title:
        "Biodegradation of Textile Dye Effluent Using Bacteria and Fungi Isolated from Textile Effluent and Optimization of Environmental Parameters",
      authors:
        "Nithya Gunasekaran, Navaneetha K. Kumar, L. R. Saranya, N. Aravindha Babu, Kanimozhi Chinnathambi, Suresh Malakondaiah, V. Mootha Rakkini, Idalni Rynthading, Mukesh Kumar Dharmalingam",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5796-5805",
      description:
        "Water pollution caused by textile industry effluents is a serious environmental concern. This study isolates bacterial and fungal strains capable of degrading synthetic dyes and optimizes environmental parameters for effective biodegradation...",
    },

    {
      id: 27,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5806-5830",
      image: "/issues/article27.jpg",
      title:
        "Mycoremediation and the Fungal Enzymatic Arsenal for Detoxification of Heavy Metals, Organic Pollutants and Emerging Contaminants: A Recent Perspective",
      authors:
        "S. Vasuki, V. Aroulmoji, Sivaraman Kumar, Marimuthu E. Pavithra, S. Parvathy, P. Vadivel, Subramanian Ammashi, R. Thirumalaisamy",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5806-5830",
      description:
        "Environmental pollutants accumulate in soil and water causing severe ecological damage. This review discusses fungal-based remediation strategies and enzymatic systems capable of detoxifying heavy metals, organic pollutants and emerging contaminants...",
    },

    {
      id: 28,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5831-5849",
      image: "/issues/article28.jpg",
      title:
        "Federated Learning Strategy for Classification of Common Pneumonia, Chest Tuberculosis and COVID-19 Using Chest CT Images",
      authors:
        "Priya Sawant, Sanjay Gandhe, Meenakshi Bhakare, Uday Zende, R. Sreemathy",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5831-5849",
      description:
        "Classification of contagious lung infections is challenging due to overlapping clinical manifestations. This study proposes a federated learning-based deep neural network to classify pneumonia, tuberculosis and COVID-19 from chest CT images while preserving patient privacy...",
    },

    {
      id: 29,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5850-5856",
      image: "/issues/article29.jpg",
      title:
        "Green Synthesis of Aloe vera Gel Extract Supported α-Fe2O3 as an Efficient Electrode Material for High-Performance Supercapacitors",
      authors:
        "S. Sumithanandhi, S. Pari, N. Banumitha Bhaumik, M. Victor Antony Raj, M. Mohan, T. Selvakumar",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5850-5856",
      description:
        "Nanoscience and green chemistry approaches are gaining importance in energy storage applications. This work demonstrates an eco-friendly synthesis of iron oxide nanoparticles using Aloe vera gel extract for use as high-performance supercapacitor electrode materials...",
    },

    {
      id: 30,
      link: "https://doi.org/10.29294/IJASE.12.2.2025.5857-5871",
      image: "/issues/article30.jpg",
      title:
        "Deep Feedforward Neural Network-Based Intrusion Detection for Securing Smart Grid Control Infrastructures",
      authors: "S. Simonthomas, R. Subramanian",
      doi: "https://doi.org/10.29294/IJASE.12.2.2025.5857-5871",
      description:
        "The increasing deployment of smart grids and networked control systems requires robust intrusion detection mechanisms. This paper proposes a deep feedforward neural network-based intrusion detection framework combined with lattice cryptosystems to enhance security...",
    },
  ];
  return (
    <section className="bg-[#a9cbd9] py-10">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-center text-[#010004] text-3xl font-bold font-serif mb-4">
          Current Issue
        </h2>
        <p className="text-xl text-[#006fb7] text-center font-bold font-sans mb-4">Volume -12, Issue - 2,  December 2025</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 bg-[#e8eaee]">
          {articles.map((article) => (
            <div
              key={article.id}
              className="bg-[#fafafa] border shadow-sm hover:shadow-lg transition rounded px-4 py-2"
            >
              {/* TITLE */}
              <Link href={article.link}>
                <h3 className="font-semibold text-gray-800 mb-1 hover:underline">
                  {article.title}
                </h3>
              </Link>
              {/* IMAGE */}
              <Link href={article.link}>
                <div className="relative w-full h-auto">
                  <Image
                    src={article.image}
                    alt={article.title}
                    width={200}
                    height={60}
                    className=" w-[370px] h-[183px] object-contain"
                  />
                </div>
              </Link>

              {/* CONTENT */}
              <div className="px-2">
                {/* AUTHORS */}
                <p className="text-[#006fb7] text-[13px] font-bold font-sans mb-1">
                  Authors: {article.authors}
                </p>

                {/* DOI */}
                <Link
                  href={article.doi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#ef075e] text-xs font-bold break-all hover:underline"
                >
                  {article.doi}
                </Link>

                {/* DESCRIPTION */}
                <p className="text-[#003366] text-[14px]">
                  {article.description}
                  {/* READ MORE */}
                   <Link
                  href={article.link}
                  
                >
                  Read More
                </Link>
                </p>

                
               
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CurrentIssue;
