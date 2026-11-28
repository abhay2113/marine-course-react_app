// Single source of truth for course images, descriptions, durations, and fees.
import cargoContainersImage from "../assets/images/cargo-containers.jpg";
import firePreventionTrainingImage from "../assets/images/fire-prevention-training.jpg";
import fireSafetyTrainingImage from "../assets/images/fire-safety-training.webp";

const courseData = {
  "otcto": {
    "bookingName": "OTCTO",
    "category": "Basic Modular",
    "duration": "6 Days",
    "fee": "₹ 4,500",
    "image": "https://images.pexels.com/photos/36563588/pexels-photo-36563588/free-photo-of-oil-tanker-at-sea-during-sunset.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Basic oil tanker and chemical tanker operations training."
  },
  "psf": {
    "bookingName": "PSF",
    "category": "Basic Modular",
    "duration": "3 Days",
    "fee": "Contact us",
    "image": "https://images.pexels.com/photos/38209970/pexels-photo-38209970/free-photo-of-lifeboats-securely-mounted-on-deck-of-cruise-ship.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Passenger Ship Familiarization."
  },
  "medical-examiners": {
    "bookingName": "Medical Examiners",
    "category": "Basic Modular",
    "duration": "1 Day",
    "fee": "Contact us",
    "image": "https://images.pexels.com/photos/31852746/pexels-photo-31852746/free-photo-of-comprehensive-first-aid-supplies-kit-essentials.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Familiarisation Course for Medical Examiner of Seafarers."
  },
  "augff": {
    "bookingName": "AUGFF",
    "category": "Basic Modular",
    "duration": "1 Day",
    "fee": "Contact us",
    "image": firePreventionTrainingImage,
    "description": "Augmentation of Fire Prevention and Fire Fighting Course."
  },
  "stsdsd": {
    "bookingName": "STSDSD",
    "category": "Basic Modular",
    "duration": "2 Days",
    "fee": "Contact us",
    "image": "https://images.pexels.com/photos/17420865/pexels-photo-17420865/free-photo-of-rescue-man-pouring-water-from-a-ship.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Security Training for Seafarers with designated Security Duties."
  },
  "r-fpff-with-fpff": {
    "bookingName": "R-FPFF with FPFF",
    "category": "Basic Modular",
    "duration": "1 Day",
    "fee": "Contact us",
    "image": firePreventionTrainingImage,
    "description": "Refresher Training For Proficiency In Fire Prevention And Fire Fighting."
  },
  "r-pst": {
    "bookingName": "R-PST",
    "category": "Basic Modular",
    "duration": "1 Day",
    "fee": "Contact us",
    "image": "https://images.pexels.com/photos/38209970/pexels-photo-38209970/free-photo-of-lifeboats-securely-mounted-on-deck-of-cruise-ship.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Refresher Training For Personal Survival Techniques."
  },
  "sfs": {
    "bookingName": "sF - SFS",
    "category": "Basic Modular",
    "duration": "1 Day",
    "fee": "Contact us",
    "image": "https://images.pexels.com/photos/17420865/pexels-photo-17420865/free-photo-of-rescue-man-pouring-water-from-a-ship.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "SFS."
  },
  "pscrb": {
    "bookingName": "PSCRB",
    "category": "Advance Modular",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": "https://images.pexels.com/photos/38209970/pexels-photo-38209970/free-photo-of-lifeboats-securely-mounted-on-deck-of-cruise-ship.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Proficiency in Survival Craft and Rescue Boats."
  },
  "mfa": {
    "bookingName": "MFA",
    "category": "Advance Modular",
    "duration": "4 Days",
    "fee": "Contact us",
    "image": "https://images.pexels.com/photos/31852746/pexels-photo-31852746/free-photo-of-comprehensive-first-aid-supplies-kit-essentials.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Medical First Aid."
  },
  "chemco": {
    "bookingName": "CHEMCO",
    "category": "Advance Modular",
    "duration": "10 Days",
    "fee": "Contact us",
    "image": "https://images.pexels.com/photos/209230/pexels-photo-209230.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Chemical Tanker Cargo Operations."
  },
  "tasco": {
    "bookingName": "TASCO",
    "category": "Advance Modular",
    "duration": "10 Days",
    "fee": "₹ 5,500",
    "image": "https://images.pexels.com/photos/36563588/pexels-photo-36563588/free-photo-of-oil-tanker-at-sea-during-sunset.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Advanced Training For Oil Tanker Cargo Operations."
  },
  "hv-m": {
    "bookingName": "HV-(M)",
    "category": "Advance Modular",
    "duration": "5 Days",
    "fee": "₹ 6,000",
    "image": fireSafetyTrainingImage,
    "description": "High voltage safety and switch gear training."
  },
  "hv-o": {
    "bookingName": "HV-(O)",
    "category": "Advance Modular",
    "duration": "1 Day",
    "fee": "Contact us",
    "image": fireSafetyTrainingImage,
    "description": "High Voltage Safety And Switch Gear."
  },
  "aff": {
    "bookingName": "AFF",
    "category": "Advance Modular",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": firePreventionTrainingImage,
    "description": "Advanced Fire Fighting training."
  },
  "r-pscrb-pst": {
    "bookingName": "R-PSCRB with PST",
    "category": "Advance Modular",
    "duration": "1 Day",
    "fee": "Contact us",
    "image": fireSafetyTrainingImage,
    "description": "Ref.-Proficiency In Survival Craft And Rescue Boats."
  },
  "r-aff": {
    "bookingName": "R-AFF",
    "category": "Advance Modular",
    "duration": "1 Day",
    "fee": "Contact us",
    "image": firePreventionTrainingImage,
    "description": "Reff.-Advanced Fire Fighting."
  },
  "r-mfa": {
    "bookingName": "R-MFA",
    "category": "Advance Modular",
    "duration": "1 Day",
    "fee": "Contact us",
    "image": "https://images.pexels.com/photos/31852746/pexels-photo-31852746/free-photo-of-comprehensive-first-aid-supplies-kit-essentials.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Reff.-Medical First Aid."
  },
  "rut-m": {
    "bookingName": "RUT (M)",
    "category": "Advance Modular",
    "duration": "11 Days",
    "fee": "Contact us",
    "image": fireSafetyTrainingImage,
    "description": "Deck Officer (Revalidation)."
  },
  "rut-o": {
    "bookingName": "RUT (O)",
    "category": "Advance Modular",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": fireSafetyTrainingImage,
    "description": "Deck Officer Re-validation (Operational)."
  },
  "mhc": {
    "bookingName": "Marine Hazmat Course",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "₹ 5,000",
    "image": "https://images.pexels.com/photos/209230/pexels-photo-209230.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Learn safe handling practices for hazardous materials in maritime operations."
  },
  "mfwc": {
    "bookingName": "Marine Fire Watchman Course",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Prepare to monitor work areas and recognise fire hazards during marine work."
  },
  "mgot": {
    "bookingName": "Marine Gangway Operator Training",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": "https://images.pexels.com/photos/16258517/pexels-photo-16258517/free-photo-of-industrial-ship-and-crane.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Build skills for safe gangway operation and access between vessels and shore."
  },
  "mic": {
    "bookingName": "Marine Inspector Course",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": "https://images.pexels.com/photos/36672961/pexels-photo-36672961/free-photo-of-dock-worker-inspecting-cargo-ship-at-sunset.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Develop practical knowledge of inspection procedures in marine operations."
  },
  "PBC": {
    "bookingName": "Marine PSB Course",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Training for safe personnel transfer using a basket in offshore operations."
  },
  "SFC": {
    "bookingName": "Marine Scaffolding Familiarization Course (SFC)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": "https://images.pexels.com/photos/33998571/pexels-photo-33998571/free-photo-of-intricate-scaffold-structure-on-building-site.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Get familiar with scaffolding systems and safe practices in marine settings."
  },
  "rc": {
    "bookingName": "Roustabout Course",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Learn the practical skills and safety basics needed for offshore roustabout work."
  },
  "rigging-scaffolding": {
    "bookingName": "Rigging and Scaffolding Training",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Build essential rigging and scaffolding skills for offshore work environments."
  },
  "mslh": {
    "bookingName": "Marine Safe Lifting & Hoisting Course",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": "https://images.pexels.com/photos/11454241/pexels-photo-11454241.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Learn safe practices for lifting and hoisting operations in marine settings."
  },
  "mfo": {
    "bookingName": "Marine Forklift Operator Course",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": "https://images.pexels.com/photos/39752902/pexels-photo-39752902/free-photo-of-industrial-forklift-at-urban-dockyard.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Develop the operating skills and safety awareness needed to handle forklifts."
  },
  "scaffolding-inspector": {
    "bookingName": "Scaffolding Inspector Course",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Learn how to inspect scaffolding and identify potential safety issues."
  },
  "iadc": {
    "bookingName": "IADC Rig Pass Course",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Build foundational safety awareness for work on drilling rigs and related sites."
  },
  "huetoac": {
    "bookingName": "HUET OPITO Approved — Code 5095",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Training in helicopter underwater escape procedures for offshore travel."
  },
  "bosiet": {
    "bookingName": "BOSIET with EBS (OPITO Approved) — Code 5700",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": "https://images.pexels.com/photos/3192662/pexels-photo-3192662.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Basic offshore safety and emergency response training, including EBS."
  },
  "huet": {
    "bookingName": "Helicopter Underwater Escape Training (HUET)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": "https://images.pexels.com/photos/35676602/pexels-photo-35676602/free-photo-of-yellow-helicopter-hovering-above-cargo-ship-at-sea.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Practise escape procedures for an aircraft emergency at sea."
  },
  "DPA": {
    "bookingName": "Designated Person Ashore (DPA)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Understand the designated person's role in supporting shipboard safety management."
  },
  "mmha": {
    "bookingName": "Marine Mental Health Awareness",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Promote mental health awareness and wellbeing in maritime workplaces."
  },
  "RAII": {
    "bookingName": "Risk Assessment & Incident Investigation (RAII)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Learn to assess risks, investigate incidents and identify preventive measures."
  },
  "MEC": {
    "bookingName": "Maritime English Course (MEC)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Strengthen English communication skills for maritime work and operations."
  },
  "BTM-R": {
    "bookingName": "Bridge Team Management Refresher (BTM-R)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Refresh bridge teamwork, communication and decision-making practices."
  },
  "BTRM": {
    "bookingName": "Bridge Team Resource Management (BTRM)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Develop effective teamwork and resource management on the bridge."
  },
  "BTRM-2": {
    "bookingName": "Bridge Team Resource Management (BTRM)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": "https://images.pexels.com/photos/33284879/pexels-photo-33284879/free-photo-of-cargo-ships-anchored-at-coastal-port-under-blue-sky.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Build communication and coordination skills for safe bridge operations."
  },
  "BRM-R": {
    "bookingName": "Bridge Resource Management Refresher (BRM-R)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Refresh resource management practices for bridge teams."
  },
  "BTRM-Re": {
    "bookingName": "Bridge Team Resource Management Refresher (BTRM-Refresher)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Reinforce bridge team communication and decision-making skills."
  },
  "BTM": {
    "bookingName": "Bridge Team Management (BTM)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Develop the teamwork and operational skills needed for effective bridge management."
  },
  "LCHS": {
    "bookingName": "Liquid Cargo Handling Simulator Training (LCHS)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Practise liquid cargo handling procedures in a simulator environment."
  },
  "LCBHST": {
    "bookingName": "LNG Cargo & Ballast Handling Simulator Training",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Train in LNG cargo and ballast handling using a simulator."
  },
  "CSC": {
    "bookingName": "Crew Safety Course (CSC)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Build awareness of safe practices and emergency response for crew members."
  },
  "WSH": {
    "bookingName": "Working Safety on Height (WSH)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Learn safe working practices and hazard awareness for work at height."
  },
  "CCM": {
    "bookingName": "Crowd & Crisis Management (CCM)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Prepare to manage crowds and respond effectively to crisis situations."
  },
  "AI": {
    "bookingName": "Accident Investigation (AI)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Learn how to analyse incidents and identify measures to prevent recurrence."
  },
  "INC": {
    "bookingName": "Ice Navigation (INC)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Build knowledge of navigation challenges and safe operations in icy waters."
  },
  "CSO": {
    "bookingName": "Company Security Officer (CSO)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Understand company security responsibilities and maritime security procedures."
  },
  "BOSIET": {
    "bookingName": "Basic Offshore Safety Induction & Emergency Training (BOSIET)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Prepare for offshore work with essential safety and emergency training."
  },
  "H2S": {
    "bookingName": "Hydrogen Sulphide Safety (H2S)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Learn essential safety practices for work in areas where H2S may be present."
  },
  "H2S-OPITO": {
    "bookingName": "Hydrogen Sulphide Safety (H2S)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": "https://images.pexels.com/photos/209230/pexels-photo-209230.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Build awareness of H2S hazards and the safety procedures used to manage them."
  },
  "HLO": {
    "bookingName": "Helicopter Landing Officer (HLO)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Prepare to coordinate safe helicopter landing operations at offshore facilities."
  },
  "HLA": {
    "bookingName": "Helicopter Landing Assistant (HLA)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Develop skills to assist with helicopter landing operations and safety checks."
  },
  "H2S-2": {
    "bookingName": "H2S OPITO Approved — Code 9014",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "OPITO-approved training covering H2S hazard awareness and emergency response."
  },
  "CA-EBS": {
    "bookingName": "CA-EBS (Compressed Air Emergency Breathing System)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Learn the use of compressed air emergency breathing systems and related procedures."
  },
  "Rigging-Slinging": {
    "bookingName": "Rigging & Slinging Course",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": "https://images.pexels.com/photos/11454241/pexels-photo-11454241.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Learn safe rigging, slinging and load-handling practices."
  },
  "Lifting-Hoisting": {
    "bookingName": "Lifting & Hoisting Course",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": "https://images.pexels.com/photos/11454241/pexels-photo-11454241.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Build knowledge of safe lifting operations, equipment and procedures."
  },
  "Banksman-Slinger": {
    "bookingName": "Banksman & Slinger Training Course",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": "https://images.pexels.com/photos/11454241/pexels-photo-11454241.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "description": "Practise safe load signalling, slinging and communication during lifting work."
  },
  "OEHTM": {
    "bookingName": "Offshore Emergency Helideck Team Member (OEHTM)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Prepare helideck team members to support emergency response offshore."
  },
  "Drilling-Familiarization": {
    "bookingName": "Drilling Familiarization Course",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Get familiar with drilling operations, equipment and the offshore work environment."
  },
  "Winch-Operator": {
    "bookingName": "Winch Operator Course",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Develop safe operating skills for winch equipment and operations."
  },
  "OERTM": {
    "bookingName": "Offshore Emergency Response Team Member (OERTM)",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Prepare to support emergency response as part of an offshore team."
  },
  "Rig-Safety-Officer": {
    "bookingName": "Rig Safety Officer Course",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Build knowledge of safety oversight and hazard prevention on drilling rigs."
  },
  "Crane-Operator": {
    "bookingName": "Crane Operator Stage Course",
    "category": "Value Added",
    "duration": "5 Days",
    "fee": "Contact us",
    "image": cargoContainersImage,
    "description": "Develop practical crane operating skills and safe lifting practices."
  }
};

export default courseData;
