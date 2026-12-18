/* Assessment content: history questions, vitals, exam areas and laboratory panels.
   Edit this file to add or change questions. Keep existing ids so saved data still matches. */

/* t: yn = Yes/No with details, ch = choose one, line = short text, text = long text, n10 = 0 to 10 scale */
var HIST = [
 {name:"Source of the history", items:[
  {id:"src",q:"Who gave the history?",t:"ch",o:["Patient","Parent or guardian","Relative or caregiver","Medical record","Other"]},
  {id:"rel",q:"Reliability of the information",t:"ch",o:["Reliable","Partly reliable","Unreliable"]},
  {id:"interp",q:"Interpreter needed",t:"yn"}]},
 {name:"Chief complaint", items:[
  {id:"cc",q:"What is the main problem, in the patient's own words?",t:"text"},
  {id:"ccdur",q:"How long has it been present?",t:"line"}]},
 {name:"History of present illness", items:[
  {id:"when",q:"When were the symptoms first noticed?",t:"line"},
  {id:"onset",q:"Onset",t:"ch",o:["Sudden (acute)","Gradual (insidious)"]},
  {id:"site",q:"Location of the problem",t:"line"},
  {id:"qual",q:"Character or quality",t:"line"},
  {id:"agg",q:"What makes it worse",t:"line"},
  {id:"relf",q:"What makes it better",t:"line"},
  {id:"assoc",q:"Associated symptoms",t:"line"},
  {id:"prog",q:"Course since it started",t:"ch",o:["Getting better","Staying the same","Getting worse","Comes and goes"]},
  {id:"appetite",q:"Change in appetite",t:"ch",o:["No change","Increased","Decreased"]},
  {id:"sleep",q:"Change in sleep pattern",t:"yn"},
  {id:"hyg",q:"Change in keeping personal hygiene",t:"yn"},
  {id:"loc",q:"Change in level of consciousness",t:"yn"},
  {id:"beh",q:"Behaviour: agitated, anxious or memory impairment",t:"yn"},
  {id:"treat",q:"Treatment tried so far",t:"line"}]},
 {name:"Pain assessment", note:"Complete if the patient has pain.", items:[
  {id:"pain",q:"Does the patient have pain now",t:"yn"},
  {id:"psite",q:"Site of the pain",t:"line"},
  {id:"ptype",q:"Type of pain",t:"ch",o:["Sharp","Dull","Burning","Cramping","Throbbing","Stabbing","Pressure or squeezing"]},
  {id:"prad",q:"Does the pain spread to another area",t:"yn"},
  {id:"ptime",q:"Timing",t:"ch",o:["Constant","Intermittent","Only with activity","Only at night"]},
  {id:"psev",q:"Pain severity (0 = none, 10 = worst)",t:"n10"}]},
 {name:"Past medical history", items:[
  {id:"pm1",q:"Earlier medical problems (diabetes, hypertension, fever)",t:"yn"},
  {id:"pm2",q:"Earlier hospitalization",t:"yn"},
  {id:"pm3",q:"Surgery or surgical treatment",t:"yn"},
  {id:"pm4",q:"Drug allergies",t:"yn"},
  {id:"pm5",q:"Infectious disease (measles, mumps, chickenpox, other)",t:"yn"},
  {id:"pm6",q:"Blood transfusion",t:"yn"},
  {id:"pm7",q:"Chronic illness: diabetes, hypertension, asthma, heart, kidney, liver, epilepsy, cancer, TB, HIV, sickle cell",t:"yn"},
  {id:"pm8",q:"Recent throat or skin infection (last 4 weeks)",t:"yn"},
  {id:"pm9",q:"Recent malaria, typhoid or other fever",t:"yn"}]},
 {name:"Allergy and immunization", items:[
  {id:"al1",q:"Food allergy",t:"yn"},
  {id:"al2",q:"Other allergy (latex, dust, pollen, insect)",t:"yn"},
  {id:"im1",q:"Immunization status",t:"ch",o:["Complete for age","Incomplete","Unknown"]},
  {id:"im2",q:"Tetanus toxoid (TT) status",t:"ch",o:["Up to date","Not up to date","Unknown"]},
  {id:"im3",q:"COVID-19 vaccine",t:"ch",o:["Vaccinated","Not vaccinated","Unknown"]}]},
 {name:"Family history", items:[
  {id:"fh0",q:"Type of family",t:"ch",o:["Nuclear","Joint"]},
  {id:"fh1",q:"Physical or psychiatric illness in the family",t:"yn"},
  {id:"fh2",q:"Genetic or inherited conditions",t:"yn"},
  {id:"fh3",q:"Alcohol or drug use in the family",t:"yn"},
  {id:"fhdm",q:"Diabetes in a close relative",t:"yn"},
  {id:"fhhtn",q:"High blood pressure in a close relative",t:"yn"},
  {id:"fhhd",q:"Heart disease or stroke",t:"yn"},
  {id:"fhkd",q:"Kidney disease",t:"yn"},
  {id:"fhca",q:"Cancer",t:"yn"},
  {id:"fhtb",q:"Tuberculosis or a household contact with TB",t:"yn"},
  {id:"fhsc",q:"Sickle cell disease or other blood disorder",t:"yn"}]},
 {name:"Personal history", items:[
  {id:"pe1",q:"Prenatal and infancy",t:"line"},
  {id:"pe2",q:"Childhood and adolescence",t:"line"},
  {id:"pe3",q:"Adulthood and maturity",t:"line"}]},
 {name:"Social history", items:[
  {id:"so1",q:"Home and living conditions",t:"line"},
  {id:"so2",q:"Occupation",t:"line"},
  {id:"so3",q:"Leisure, exercise and diet",t:"line"},
  {id:"so4",q:"Alcohol use",t:"yn"},
  {id:"so5",q:"Tobacco use",t:"yn"},
  {id:"so6",q:"Khat chewing",t:"yn"},
  {id:"so7",q:"Other drug use",t:"yn"},
  {id:"so8",q:"Education level",t:"line"},
  {id:"so9",q:"Marital status",t:"ch",o:["Single","Married","Divorced or separated","Widowed"]},
  {id:"so10",q:"Who lives with and supports the patient",t:"line"},
  {id:"so11",q:"Main source of drinking water",t:"ch",o:["Piped","Protected well or spring","Unprotected source","River, pond or lake","Other"]},
  {id:"so12",q:"Latrine or toilet available",t:"yn"}]},
 {name:"Nutrition and elimination", items:[
  {id:"nu1",q:"Usual diet and meals per day",t:"line"},
  {id:"nu2",q:"Fluid intake per day",t:"line"},
  {id:"nu3",q:"Recent weight change",t:"ch",o:["No change","Gained","Lost"]},
  {id:"el1",q:"Urination: frequency, amount, pain",t:"line"},
  {id:"el2",q:"Urine color (clear, dark, red, cola-colored)",t:"line"},
  {id:"el3",q:"Bowel habit",t:"ch",o:["Regular","Constipation","Diarrhea"]},
  {id:"el4",q:"Blood or mucus in the stool",t:"yn"}]},
 {name:"Sleep, activity and daily living", items:[
  {id:"sa1",q:"Hours of sleep per night",t:"line"},
  {id:"sa2",q:"Daily living (bathing, dressing, eating, toileting)",t:"ch",o:["Independent","Needs some help","Fully dependent"]},
  {id:"sa3",q:"Exercise and usual activity",t:"line"},
  {id:"sa4",q:"Uses a walking aid or other device",t:"yn"}]},
 {name:"Obstetric and gynecologic", note:"Complete for female patients where it applies.", items:[
  {id:"ob1",q:"Last menstrual period (LMP)",t:"line"},
  {id:"ob2",q:"Menstrual cycle",t:"ch",o:["Regular","Irregular","No periods"]},
  {id:"ob3",q:"Gravida, para, abortions",t:"line"},
  {id:"ob4",q:"Currently pregnant",t:"yn"},
  {id:"ob5",q:"Currently breastfeeding",t:"yn"},
  {id:"ob6",q:"Family planning method",t:"line"},
  {id:"ob7",q:"Vaginal discharge, bleeding or pelvic pain",t:"yn"}]},
 {name:"Pediatric history", note:"Complete for children.", items:[
  {id:"pd1",q:"Birth",t:"ch",o:["Term","Preterm","Unknown"]},
  {id:"pd2",q:"Birth weight",t:"line"},
  {id:"pd3",q:"Feeding",t:"ch",o:["Exclusive breastfeeding","Mixed feeding","Formula","Family foods"]},
  {id:"pd4",q:"Concern about development (sitting, walking, talking)",t:"yn"},
  {id:"pd5",q:"Growth chart or weight for age",t:"line"}]},
 {name:"Medication history", items:[
  {id:"md1",q:"Current medicines",t:"line"},
  {id:"md2",q:"Past medicines",t:"line"},
  {id:"md3",q:"Over-the-counter medicines or herbal supplements",t:"yn"},
  {id:"md4",q:"Takes the medicines as prescribed",t:"ch",o:["Takes as prescribed","Misses doses","Not taking"]},
  {id:"md5",q:"Traditional or holy water treatment",t:"yn"}]},
 {name:"Psychosocial and spiritual", items:[
  {id:"ps1",q:"Mood during the interview",t:"ch",o:["Calm","Anxious","Sad or withdrawn","Angry or irritable"]},
  {id:"ps2",q:"How the patient copes with illness",t:"line"},
  {id:"ps3",q:"Major recent stress or loss",t:"yn"},
  {id:"ps4",q:"Spiritual or cultural needs",t:"line"},
  {id:"ps5",q:"What the patient understands about the illness",t:"line"},
  {id:"ps6",q:"What the patient expects from care",t:"line"}]},
 {name:"Review of systems", items:[
  {id:"r1",q:"Skin: rash, itching, color change",t:"yn"},
  {id:"r2",q:"Head, eyes, ears, nose, mouth and throat: pain, discharge, vision or hearing change",t:"yn"},
  {id:"r3",q:"Respiratory: cough, breathlessness",t:"yn"},
  {id:"r4",q:"Cardiovascular: chest pain, palpitations, swelling",t:"yn"},
  {id:"r5",q:"Gastrointestinal: nausea, vomiting, diarrhea, constipation",t:"yn"},
  {id:"r6",q:"Urinary: pain, frequency, color change",t:"yn"},
  {id:"r7",q:"Nervous: headache, dizziness, weakness, numbness",t:"yn"},
  {id:"r8",q:"General: fatigue, fever, weight change",t:"yn"},
  {id:"r9",q:"Musculoskeletal: joint pain, swelling, stiffness",t:"yn"},
  {id:"r10",q:"Endocrine: excessive thirst, heat or cold intolerance",t:"yn"},
  {id:"r11",q:"Blood: easy bruising or bleeding",t:"yn"},
  {id:"r12",q:"Mental health: low mood, worry, sleep problems",t:"yn"},
  {id:"r13",q:"Reproductive: discharge, menstrual or sexual problems",t:"yn"}]}
];

var VIT = [
 ["temp","Temperature (°C)","36.1 to 37.2"],
 ["pulse","Pulse (beats/min)","60 to 100"],
 ["resp","Respiration (breaths/min)","12 to 20"],
 ["sys","Blood pressure, systolic (mmHg)","90 to 139"],
 ["dia","Blood pressure, diastolic (mmHg)","60 to 89"],
 ["spo2","Oxygen saturation SpO2 (%)","95 to 100"],
 ["pain","Pain score (0 to 10)",""],
 ["ht","Height (cm)",""],
 ["wt","Weight (kg)",""]
];
var RANGE = {temp:[36.1,37.2],pulse:[60,100],resp:[12,20],sys:[90,139],dia:[60,89],spo2:[95,100]};

var SOUNDS = ["Flat","Dull","Resonant","Hyperresonant","Tympanic"];
var GR05 = ["0 No contraction","1 Flicker","2 Moves, not against gravity","3 Against gravity","4 Against some resistance","5 Normal power"];
var GR04 = ["0 Absent","1+ Diminished","2+ Normal","3+ Brisk","4+ Very brisk, clonus"];
var PULSE = ["0 Absent","1+ Weak","2+ Normal","3+ Full","4+ Bounding"];
var EDEMA = ["None","1+ (2 mm)","2+ (4 mm)","3+ (6 mm)","4+ (8 mm)"];
var BSOUND = ["Normal","Hyperactive","Hypoactive","Absent"];
var LUNGS = ["Vesicular","Bronchovesicular","Bronchial","Diminished","Absent","Wheeze","Crackles"];
var HEART = ["S1 S2 normal","Murmur","Extra sound S3","Extra sound S4","Friction rub"];

/* Exam item = "label"  or  [label, hint, extraLabel, [extra options]].
   Old groups keep their position so saved data matches. New groups are added at the end. */
var EXAM = {
 inspection:{
  title:"Inspection",
  lead:"Look with good light and a quiet room. Note color, size, location, texture, symmetry, odors and sounds.",
  groups:[
   ["General survey",["Body build, height and weight fit age and lifestyle","Posture and gait (standing, sitting, walking)","Hygiene and grooming","Body and breath odor","No signs of distress in posture or facial expression","Attitude and mood appropriate to the situation","Speech: amount, pace, clarity and organization of thought"]],
   ["Skin",["Color uniform, no pallor, cyanosis or jaundice","No rash, lesions or scars","No bruising","No excessive sweating","No swelling or edema"]],
   ["Head, eyes, ears, nose, mouth and throat",["Head and face symmetrical","Eyes: conjunctiva, sclera and pupils","Ears: shape, position, discharge","Nose: shape, discharge, breathing through the nose","Teeth, mouth and tongue","Throat"]],
   ["Neck",["Neck symmetrical, no visible swelling","Neck veins not distended"]],
   ["Chest and respiratory",["Chest shape and symmetry","Breathing rate and pattern regular","No use of accessory muscles, no oral breathing"]],
   ["Cardiovascular, abdomen and urinary",["Skin and lip color suggest good circulation","Abdomen contour and symmetry","Urine color and amount, if observed"]],
   ["Nervous system and extremities",["Alert and oriented","Movement of arms and legs equal","No tremor or abnormal movements"]],
   ["Eyes in detail",["Conjunctiva pink, not pale","Sclera white, not yellow","No periorbital edema","Eyelids and eyelashes normal",["Pupils equal, round and reactive to light","","Pupils",["Equal and reactive","Unequal","Fixed","Dilated","Pinpoint"]],"Eye movements follow a moving target","No eye discharge or redness"]],
   ["Ears, nose and sinuses",["Ear canals and drums: no discharge or redness","Hearing responds to normal voice","Nasal mucosa pink, no polyps or bleeding","Septum midline"]],
   ["Mouth and throat in detail",["Lips moist and pink, no cracks","Oral mucosa pink and moist, no sores","Tongue pink, moist, no coating","Gums healthy, teeth in good condition","Tonsils not enlarged, throat not red","Uvula midline"]],
   ["Breasts and axillae",["Breasts symmetrical, skin normal","Nipples normal, no discharge or retraction","No skin dimpling or redness"]],
   ["Musculoskeletal",["Spine straight, normal curves","Joints: no deformity, redness or swelling","Muscle bulk equal on both sides","Gait smooth and balanced"]],
   ["Genitourinary (when appropriate and with consent)",["External genitalia normal, no lesions or discharge","Urethral opening normal, no discharge","Suprapubic area: no bulge"]],
   ["Peripheral vascular",["No varicose veins","No leg swelling or color change","Skin of legs: hair, color and warmth normal","No ulcers on feet or legs"]],
   ["Neurological: level of consciousness",[["Orientation to person, place and time","","Orientation",["Fully oriented","Disoriented to time","Disoriented to place","Disoriented to person"]],"Speech clear, follows commands","Face symmetrical when smiling or showing teeth","No drooping eyelid or facial droop"]]
  ],
  chips:["Pallor","Cyanosis","Jaundice","Rash","Lesion or scar","Bruising","Edema","Excessive sweating","Asymmetry","Abnormal gait","Abnormal posture","Distress on face","Poor hygiene","Abnormal body or breath odor","Mouth breathing","Accessory muscle use","Abdominal distension","Distended neck veins","Confusion or agitation","Abnormal speech",
   "Periorbital edema","Pale conjunctiva","Yellow sclera","Unequal pupils","Ear or nose discharge","Cracked lips or dry mouth","Enlarged tonsils","Joint deformity","Varicose veins","Leg ulcer","Facial droop","Decreased consciousness"]
 },
 palpation:{
  title:"Palpation",
  lead:"Use the finger pads. Light palpation always comes first, because heavy pressure dulls the sense of touch. Deep palpation is not routine. Avoid it with acute or undiagnosed abdominal pain.",
  groups:[
   ["Skin and general",["Temperature normal","Moisture and texture normal","Turgor normal","No edema on pressure"]],
   ["Head and neck",["Head and face: no tenderness or masses","Lymph nodes not enlarged","Thyroid and neck: no masses"]],
   ["Chest and heart",["Chest wall: no tenderness or masses","Chest expansion equal both sides","Pulses: rate, rhythm and strength","Apical impulse"]],
   ["Abdomen, light palpation",["No tenderness","No guarding or rigidity","No superficial masses"]],
   ["Abdomen, deep palpation (only if no acute pain)",["Organ edges and size normal","No deep masses","No deep tenderness"]],
   ["Extremities and joints",["Peripheral pulses present and equal","No joint swelling or tenderness","Muscle tone normal, no spasm"]],
   ["Sinuses, thyroid and lymph nodes",["Frontal and maxillary sinuses not tender","Thyroid smooth, moves on swallowing, not enlarged","Cervical nodes not enlarged","Axillary nodes not enlarged","Inguinal nodes not enlarged"]],
   ["Breasts",["No lumps or thickening","No tenderness","No nipple discharge on gentle pressure"]],
   ["Abdominal organs and bladder",["Liver edge not felt below the costal margin","Spleen not palpable","Kidneys not palpable, not tender","Bladder not distended","No suprapubic tenderness","No hernia on coughing"]],
   ["Peripheral circulation",[["Radial pulse","","Pulse grade",PULSE],["Brachial pulse","","Pulse grade",PULSE],["Femoral pulse","","Pulse grade",PULSE],["Dorsalis pedis pulse","","Pulse grade",PULSE],["Posterior tibial pulse","","Pulse grade",PULSE],["Capillary refill less than 2 seconds","","Refill",["Less than 2 seconds","2 to 3 seconds","More than 3 seconds"]],["Edema of legs, feet, face or sacrum","","Pitting grade",EDEMA]]],
   ["Muscle power (0 to 5)",[["Upper limbs, right","","Power",GR05],["Upper limbs, left","","Power",GR05],["Lower limbs, right","","Power",GR05],["Lower limbs, left","","Power",GR05]]],
   ["Reflexes and sensation",[["Biceps reflex","","Reflex",GR04],["Triceps reflex","","Reflex",GR04],["Knee (patellar) reflex","","Reflex",GR04],["Ankle reflex","","Reflex",GR04],"Plantar response flexor (toes go down)","Light touch and pain sensed equally on both sides","Range of motion of joints full and painless"]]
  ],
  chips:["Tenderness","Mass","Warmth","Cool or clammy skin","Poor skin turgor","Pitting edema","Enlarged lymph nodes","Guarding or rigidity","Weak or absent pulse","Irregular pulse","Organ enlargement","Crepitus","Muscle spasm","Joint swelling",
   "Enlarged thyroid","Breast lump","Hepatomegaly","Splenomegaly","Distended bladder","Hernia","Reduced muscle power","Absent or brisk reflexes","Reduced sensation","Delayed capillary refill"]
 },
 percussion:{
  title:"Percussion",
  lead:"Strike directly with finger pads, or indirectly with the middle finger on the body. Move from the wrist, with firm, rapid and short blows. Record the sound heard.",
  sound:true,
  groups:[
   ["Chest",[["Lung fields, front and back","Expected: resonance"],["Heart borders","Expected: dullness"]]],
   ["Abdomen",[["Stomach and bowel","Expected: tympany"],["Liver","Expected: dullness"],["Spleen","Expected: dullness"],["Rest of abdomen","Expected: tympany, no unexpected dullness"]]],
   ["Other",[["Muscle or bone area","Expected: flatness"]]],
   ["Kidneys, bladder and fluid",[
     ["Costovertebral angle (kidney) tenderness","Expected: no pain on a gentle fist strike","Tenderness",["None","Right","Left","Both sides"]],
     ["Suprapubic area (bladder)","Expected: tympany when empty, dullness if full"],
     ["Shifting dullness","Expected: none. Dullness that shifts suggests ascites","Result",["Absent","Present"]]]],
   ["Sinuses",[["Frontal and maxillary sinuses","Expected: no pain","Tenderness",["None","Frontal","Maxillary","Both"]]]]
  ],
  chips:["Hyperresonance over lung","Dullness over lung","Flatness over unexpected area","Dullness in abdomen (fluid or mass)","Loss of tympany","Enlarged organ border","Painful on percussion","Kidney angle tenderness","Dull bladder (retention)","Shifting dullness (ascites)","Sinus tenderness"],
  noSoundIdx:{"3-0":1,"3-2":1,"4-0":1}
 },
 auscultation:{
  title:"Auscultation",
  lead:"Use the diaphragm for high-pitched sounds such as bronchial sounds and the bell for low-pitched sounds such as some heart sounds. Many programs listen to the abdomen before palpating or percussing it, so touch does not change bowel sounds.",
  groups:[
   ["Lungs",["Breath sounds clear in all fields","No wheeze, crackles or stridor","Air entry equal both sides"]],
   ["Heart",["Rate and rhythm regular","Heart sounds clear, no murmur","No extra heart sounds"]],
   ["Abdomen",["Bowel sounds present in all quadrants","No hyperactive or absent bowel sounds"]],
   ["Vessels and other",["No bruit over carotid or other vessels","Other sounds"]],
   ["Lungs by area",[["Anterior, upper lobes","","Sound",LUNGS],["Anterior, middle and lower lobes","","Sound",LUNGS],["Posterior, upper lobes","","Sound",LUNGS],["Posterior, lower lobes","","Sound",LUNGS],["Lateral, right and left","","Sound",LUNGS]]],
   ["Heart by valve area",[["Aortic: 2nd intercostal space, right sternal border","","Sound",HEART],["Pulmonic: 2nd intercostal space, left sternal border","","Sound",HEART],["Erb's point: 3rd intercostal space, left sternal border","","Sound",HEART],["Tricuspid: 4th or 5th intercostal space, left sternal border","","Sound",HEART],["Mitral (apex): 5th intercostal space, mid-clavicular line","","Sound",HEART]]],
   ["Abdomen by quadrant",[["Right upper quadrant","","Bowel sounds",BSOUND],["Left upper quadrant","","Bowel sounds",BSOUND],["Right lower quadrant","","Bowel sounds",BSOUND],["Left lower quadrant","","Bowel sounds",BSOUND]]],
   ["Bruits",["No carotid bruit","No renal artery bruit","No abdominal aortic bruit","No femoral bruit"]],
   ["Blood pressure by auscultation",["Korotkoff sounds clear, arm at heart level, correct cuff size"]]
  ],
  chips:["Wheeze","Crackles","Stridor","Absent breath sounds","Diminished breath sounds","Gurgling","Murmur","Extra heart sound","Irregular rhythm","Tachycardia","Bradycardia","Absent bowel sounds","Hyperactive bowel sounds","Bruit","Pericardial friction rub","Pleural friction rub","Bronchial breathing over lung"]
 }
};

/* Laboratory and other tests.
   Row types: num = number with reference range (lo, hi; or mlo/mhi and flo/fhi for male and female),
              sel = choose a result (n = normal choices, any other choice is flagged abnormal),
              txt = free text. Ranges are typical adult values. Always follow your own laboratory's ranges. */
var LAB = [
 {id:"cbc",name:"CBC (complete blood count)",rows:[
  {k:"wbc",l:"WBC",u:"×10³/µL",lo:4,hi:11,step:.1},
  {k:"rbc",l:"RBC",u:"×10⁶/µL",mlo:4.5,mhi:5.9,flo:4.1,fhi:5.1,step:.01},
  {k:"hgb",l:"Hemoglobin",u:"g/dL",mlo:13.5,mhi:17.5,flo:12,fhi:15.5,step:.1},
  {k:"hct",l:"Hematocrit",u:"%",mlo:41,mhi:53,flo:36,fhi:46,step:.1},
  {k:"mcv",l:"MCV",u:"fL",lo:80,hi:100,step:.1},
  {k:"mch",l:"MCH",u:"pg",lo:27,hi:33,step:.1},
  {k:"mchc",l:"MCHC",u:"g/dL",lo:32,hi:36,step:.1},
  {k:"plt",l:"Platelets",u:"×10³/µL",lo:150,hi:450,step:1},
  {k:"neu",l:"Neutrophils",u:"%",lo:40,hi:70,step:1},
  {k:"lym",l:"Lymphocytes",u:"%",lo:20,hi:40,step:1},
  {k:"mon",l:"Monocytes",u:"%",lo:2,hi:8,step:1},
  {k:"eos",l:"Eosinophils",u:"%",lo:1,hi:4,step:1},
  {k:"bas",l:"Basophils",u:"%",lo:0,hi:1,step:1},
  {k:"esr",l:"ESR",u:"mm/h",mlo:0,mhi:15,flo:0,fhi:20,step:1},
  {k:"smear",l:"Blood film (peripheral smear)",t:"txt"},
  {k:"abo",l:"Blood group and Rh",t:"txt"}]},
 {id:"elec",name:"Electrolytes",rows:[
  {k:"na",l:"Sodium (Na)",u:"mmol/L",lo:135,hi:145,step:1},
  {k:"k",l:"Potassium (K)",u:"mmol/L",lo:3.5,hi:5,step:.1},
  {k:"cl",l:"Chloride (Cl)",u:"mmol/L",lo:98,hi:107,step:1},
  {k:"hco3",l:"Bicarbonate (HCO3)",u:"mmol/L",lo:22,hi:29,step:1},
  {k:"ca",l:"Calcium (Ca)",u:"mg/dL",lo:8.5,hi:10.5,step:.1},
  {k:"mg",l:"Magnesium (Mg)",u:"mg/dL",lo:1.7,hi:2.2,step:.1},
  {k:"phos",l:"Phosphate",u:"mg/dL",lo:2.5,hi:4.5,step:.1}]},
 {id:"renal",name:"Renal function",rows:[
  {k:"bun",l:"BUN (urea nitrogen)",u:"mg/dL",lo:7,hi:20,step:.1},
  {k:"cr",l:"Creatinine",u:"mg/dL",mlo:.7,mhi:1.3,flo:.6,fhi:1.1,step:.01},
  {k:"ua",l:"Uric acid",u:"mg/dL",mlo:3.4,mhi:7,flo:2.4,fhi:6,step:.1},
  {k:"egfr",l:"eGFR",u:"mL/min/1.73 m²",lo:90,hi:200,step:1}]},
 {id:"liver",name:"Liver function",rows:[
  {k:"alt",l:"ALT (SGPT)",u:"U/L",lo:7,hi:56,step:1},
  {k:"ast",l:"AST (SGOT)",u:"U/L",lo:10,hi:40,step:1},
  {k:"alp",l:"ALP",u:"U/L",lo:44,hi:147,step:1},
  {k:"tbil",l:"Total bilirubin",u:"mg/dL",lo:.1,hi:1.2,step:.1},
  {k:"dbil",l:"Direct bilirubin",u:"mg/dL",lo:0,hi:.3,step:.1},
  {k:"alb",l:"Albumin",u:"g/dL",lo:3.5,hi:5,step:.1},
  {k:"tp",l:"Total protein",u:"g/dL",lo:6,hi:8.3,step:.1}]},
 {id:"glu",name:"Glucose and lipids",rows:[
  {k:"fbs",l:"Fasting blood sugar (FBS)",u:"mg/dL",lo:70,hi:99,step:1},
  {k:"rbs",l:"Random blood sugar (RBS)",u:"mg/dL",lo:70,hi:139,step:1},
  {k:"a1c",l:"HbA1c",u:"%",lo:4,hi:5.6,step:.1},
  {k:"chol",l:"Total cholesterol",u:"mg/dL",lo:0,hi:199,step:1},
  {k:"ldl",l:"LDL",u:"mg/dL",lo:0,hi:99,step:1},
  {k:"hdl",l:"HDL",u:"mg/dL",mlo:40,mhi:999,flo:50,fhi:999,step:1},
  {k:"tg",l:"Triglycerides",u:"mg/dL",lo:0,hi:149,step:1}]},
 {id:"urine",name:"Urinalysis",rows:[
  {k:"col",l:"Color",t:"sel",n:["Pale yellow","Yellow"],o:["Pale yellow","Yellow","Dark yellow","Orange","Red","Brown or cola-colored","Other"]},
  {k:"app",l:"Appearance",t:"sel",n:["Clear"],o:["Clear","Slightly cloudy","Cloudy","Turbid"]},
  {k:"sg",l:"Specific gravity",u:"",lo:1.005,hi:1.03,step:.001},
  {k:"ph",l:"pH",u:"",lo:4.5,hi:8,step:.1},
  {k:"pro",l:"Protein",t:"sel",n:["Negative"],o:["Negative","Trace","1+","2+","3+","4+"]},
  {k:"glu",l:"Glucose",t:"sel",n:["Negative"],o:["Negative","Trace","1+","2+","3+","4+"]},
  {k:"ket",l:"Ketones",t:"sel",n:["Negative"],o:["Negative","Trace","1+","2+","3+"]},
  {k:"bld",l:"Blood",t:"sel",n:["Negative"],o:["Negative","Trace","1+","2+","3+"]},
  {k:"bil",l:"Bilirubin",t:"sel",n:["Negative"],o:["Negative","1+","2+","3+"]},
  {k:"uro",l:"Urobilinogen",t:"sel",n:["Normal"],o:["Normal","Increased"]},
  {k:"le",l:"Leukocyte esterase",t:"sel",n:["Negative"],o:["Negative","Trace","1+","2+","3+"]},
  {k:"nit",l:"Nitrite",t:"sel",n:["Negative"],o:["Negative","Positive"]},
  {k:"mrbc",l:"Microscopy: red cells (RBC)",u:"/HPF",lo:0,hi:3,step:1},
  {k:"mwbc",l:"Microscopy: white cells (WBC, pus cells)",u:"/HPF",lo:0,hi:5,step:1},
  {k:"epi",l:"Microscopy: epithelial cells",t:"sel",n:["None","Few"],o:["None","Few","Moderate","Many"]},
  {k:"cast",l:"Microscopy: casts",t:"sel",n:["None"],o:["None","Hyaline","RBC casts","WBC casts","Granular casts","Other"]},
  {k:"crys",l:"Microscopy: crystals",t:"sel",n:["None"],o:["None","Calcium oxalate","Uric acid","Triple phosphate","Other"]},
  {k:"bact",l:"Microscopy: bacteria",t:"sel",n:["None"],o:["None","Few","Moderate","Many"]},
  {k:"uvol",l:"Urine output (24 hours)",u:"mL",t:"free"}]},
 {id:"stool",name:"Stool examination",rows:[
  {k:"con",l:"Consistency",t:"sel",n:["Formed"],o:["Formed","Soft","Loose","Watery","Hard"]},
  {k:"col",l:"Color",t:"sel",n:["Brown"],o:["Brown","Black (melena)","Red","Pale or clay","Green","Yellow"]},
  {k:"muc",l:"Mucus",t:"sel",n:["None"],o:["None","Present"]},
  {k:"vb",l:"Visible blood",t:"sel",n:["None"],o:["None","Present"]},
  {k:"fob",l:"Occult blood",t:"sel",n:["Negative"],o:["Negative","Positive"]},
  {k:"ova",l:"Ova, cysts and parasites",t:"sel",n:["None seen"],o:["None seen","Ascaris lumbricoides","Hookworm","Trichuris trichiura","Strongyloides","Schistosoma mansoni","Taenia","Giardia lamblia","Entamoeba histolytica","Other"]},
  {k:"swbc",l:"Pus cells",t:"sel",n:["None","Few"],o:["None","Few","Moderate","Many"]},
  {k:"hp",l:"H. pylori stool antigen",t:"sel",n:["Negative"],o:["Negative","Positive"]},
  {k:"scul",l:"Stool culture",t:"txt"}]},
 {id:"other",name:"Other laboratory tests",rows:[
  {k:"mal",l:"Malaria (rapid test or film)",t:"sel",n:["Negative"],o:["Negative","P. falciparum","P. vivax","Mixed"]},
  {k:"hiv",l:"HIV rapid test",t:"sel",n:["Non-reactive"],o:["Non-reactive","Reactive"]},
  {k:"hbs",l:"HBsAg (hepatitis B)",t:"sel",n:["Negative"],o:["Negative","Positive"]},
  {k:"hcv",l:"Hepatitis C antibody",t:"sel",n:["Negative"],o:["Negative","Positive"]},
  {k:"vdrl",l:"VDRL or RPR (syphilis)",t:"sel",n:["Non-reactive"],o:["Non-reactive","Reactive"]},
  {k:"hcg",l:"Pregnancy test (urine hCG)",t:"sel",n:["Negative"],o:["Negative","Positive"]},
  {k:"gx",l:"GeneXpert MTB/RIF",t:"sel",n:["Not detected"],o:["Not detected","MTB detected, rifampicin sensitive","MTB detected, rifampicin resistant"]},
  {k:"afb",l:"Sputum AFB smear",t:"sel",n:["Negative"],o:["Negative","Scanty","1+","2+","3+"]},
  {k:"aso",l:"ASO titer",t:"sel",n:["Normal"],o:["Normal","Raised"]},
  {k:"crp",l:"CRP",t:"sel",n:["Negative","Normal"],o:["Negative","Normal","Raised"]},
  {k:"widal",l:"Widal test",t:"sel",n:["Negative"],o:["Negative","Positive"]},
  {k:"bcul",l:"Blood culture",t:"txt"},
  {k:"cul",l:"Other culture and sensitivity",t:"txt"}]},
 {id:"img",name:"Imaging, ECG and procedures",rows:[
  {k:"cxr",l:"Chest X-ray",t:"txt"},
  {k:"axr",l:"Abdominal X-ray",t:"txt"},
  {k:"us",l:"Ultrasound",t:"txt"},
  {k:"ct",l:"CT or MRI",t:"txt"},
  {k:"ecg",l:"ECG",t:"txt"},
  {k:"echo",l:"Echocardiogram",t:"txt"},
  {k:"bx",l:"Biopsy or other procedure",t:"txt"}]}
];
