/* Learning Zone Anatomy: approved interactive teaching models. */
window.azCleanSceneData={
    hike:{region:'pelvis',title:'Pelvic Hike / Drop',positive:'Pelvic Hike',negative:'Pelvic Drop',pairPositive:'Hike + Internal Rotation',pairNegative:'Drop + External Rotation',local:'The selected side of the pelvis rises or lowers. Hip rotation stays separate in Local view.',chain:'The selected side of the pelvis rises or lowers, paired with hip rotation in this teaching preset.',reference:'Focus: {side} hemipelvis and {side} hip. Pelvic elevation and hip rotation are separate movements.',source:'Jamie Smith, Hip Rotation Continuum, visible at approximately 1:00 in Everyone NEEDS Hip Internal Rotation. The slide pairs hip hike with internal rotation and hip drop with external rotation.',note:'Selected hemipelvis is labeled. This is a paired movement example; hiking the pelvis does not automatically create axial hip rotation.'},
    tilt:{region:'pelvis',title:'Anterior / Posterior Pelvic Tilt',positive:'Anterior Pelvic Tilt',negative:'Posterior Pelvic Tilt',local:'Follow the front and back of the pelvis relative to the stationary femurs.',chain:'See the same tilt in the context of the entire body.',reference:'The pelvis rotates in the sagittal plane about a transverse axis through the hip centers.',source:'Lewis et al. (2017), The Human Pelvis: Variation in Structure and Function During Gait.',note:'During anterior tilt the front of the pelvis moves forward and down relative to the back. Posterior tilt reverses that motion. The whole body view keeps the thighs and trunk as stationary references.'},
    hip:{region:'femur',title:'Femoral Internal / External Rotation at the Hip',positive:'Femoral Internal Rotation',negative:'Femoral External Rotation',local:'Watch the front of the selected femur turn toward or away from the midline.',chain:'The same femoral rotation is shown with the lower leg and the rest of the body visible.',reference:'The pelvis is the reference. The femoral head and the center of the knee define the axis.',source:'Neumann (2010), Kinesiology of the Hip: A Focus on Muscular Actions. Lewis et al. (2017), The Human Pelvis: Variation in Structure and Function During Gait.',note:'This illustration shows the femur moving relative to a stationary pelvis. In a weight-bearing task, the pelvis can also rotate relative to a supported femur.'},
    ribs:{region:'ribs',title:'Rib Motion During Breathing',positive:'Inhalation / Expansion',negative:'Exhalation / Return',pairPositive:'Inhalation / Expansion',pairNegative:'Exhalation / Return',local:'Explore the ribs elevating and widening. Use Front or Oblique view to follow lateral expansion.',chain:'Explore rib motion with the spine and pelvis visible as context. Breathing stays separate from the global movement presets.',reference:'Reference: thoracic spine. Lateral expansion and a whole ribcage shift are different movements.',source:'Training Model’s ribcage, spine and breathing curriculum; Rami’s movement course, chapter on the axial skeleton and breathing.',note:'The animation shows rib and sternum motion. Rib angles are illustrative. Select Add Muscle to see the diaphragm descend as the ribs rise. The model does not calculate lung volume.'},
    ribshift:{region:'ribs',title:'Posterior / Anterior Ribcage Shift',positive:'Posterior Shift',negative:'Anterior Shift',pairPositive:'Posterior Shift + Protraction',pairNegative:'Anterior Shift + Retraction',local:'Move the ribcage backward or forward relative to the pelvis, without making it expand.',chain:'Pair the ribcage shift with scapular movement around the thoracic surface.',reference:'Reference: pelvis. Translation of the ribcage is shown separately from rib expansion.',source:'Jamie presentation, slide 61. The pectoralis major example pairs a posterior ribcage shift with scapular protraction, and an anterior shift with retraction.',note:'A contextual teaching association. Rib translation does not automatically cause breathing expansion.'},
    scapula:{region:'scapula',title:'Protraction / Retraction',positive:'Scapular Protraction',negative:'Scapular Retraction',pairPositive:'Protraction + Posterior Shift',pairNegative:'Retraction + Anterior Shift',local:'Watch the scapula move around the ribcage, rather than moving straight out into space.',chain:'Follow scapular motion together with the paired ribcage shift.',reference:'Reference: ribcage. Use Back or Oblique view to see both scapulae clearly.',source:'Jamie presentation, slides 61 and 64, covering scapular and ribcage relationships and proximal reorientation.',note:'Schematic scapulothoracic motion. Protraction/retraction is separate from scapular tilt and upward/downward rotation.'},
    foot:{region:'foot',title:'Pronation / Supination',positive:'Pronation',negative:'Supination',pairPositive:'Pronation + Internal Rotation + Adduction',pairNegative:'Supination + External Rotation + Abduction',local:'Follow the heel and medial arch as the foot changes shape under load.',chain:'A loaded-leg teaching example links foot pronation with tibial and femoral internal rotation and hip adduction.',reference:'Watch the calcaneus move relative to the talus. In Chain view, follow the femur relative to the pelvis while the foot stays supported.',source:'Souza et al. (2010), Temporal couplings between rearfoot-shank complex and hip joint during walking. Chida et al. (2022), Comparing the effects of excessive foot pronation on the pelvis and lower limb alignment between the extended and flexed knee positions. These studies support a contextual loading example.',note:'The shaded sole shows illustrative soft-tissue contact, not measured pressure; bones remain above the ground. Pronation lowers the medial arch and broadens midfoot contact in this loading example; supination raises the arch and reduces medial contact. The pronation and hip adduction association depends on task and knee position. This schematic uses a slightly flexed, loaded leg. Motion paths and amounts illustrate the relationship; they are not recorded participant data. Visual references: BioDigital, Visible Body and Complete Anatomy. Original procedural meshes; their proprietary models have not been copied.'},
    chain:{region:'chain',title:'Coordinated Chain',positive:'Posterior Pattern',negative:'Anterior Pattern',pairPositive:'PPT + Posterior Shift + Protraction',pairNegative:'APT + Anterior Shift + Retraction',local:'Inspect pelvic tilt relative to the visible femurs.',chain:'Explore your requested coordinated pattern through the pelvis, ribcage and scapulae.',reference:'Reference: global body position. Each region keeps its own local movement and reference frame.',source:'Requested whole body teaching preset. Rami’s course document describes a global flexion tendency involving PPT and scapular protraction. Jamie’s slide 61 supplies the ribcage/scapula pairing.',note:'A coordinated example for teaching. Regional motions can occur independently and in other combinations.'}
  };

window.azAppliedScenes={
 rdl:{
  title:'Romanian Deadlift',labels:['Midfoot','Heel Bias'],ends:['Stand','Hinge'],view:'side',
  captions:{a:['The teal arrows mark the intended midfoot pressure. Begin with the bar close to the legs.','The hips move back while the bar stays near the legs.','The shaft finishes just below the knees. The pelvis and trunk hinge together.'],b:['The teal arrows mark the intended heel pressure. Compare their position with the midfoot setup.','The upper back rounds, the shoulder blades wrap forward around the rib cage, and the bar drifts forward.','At the bottom, the back is rounder and the shaft sits below and farther in front of the knees.']},
  source:'Rami’s proposed hinge example. Jamie Smith’s course framework covers foot pressure, centre of mass, base of support and coordinated reorganization. Rami’s course document describes a global flexion pattern.',
  note:'The reviewed Jamie material does not directly establish this entire heel bias, rounding and bar drift sequence. This is a selected teaching strategy. The arrows illustrate the intended pressure location. Their size is fixed. The model calculates neither foot pressure nor ground reaction force.'
 },
 squat:{
  title:'Back Squat',labels:['Reference','Extension Bias'],ends:['Standing','Full Squat'],view:'side',
  captions:{a:['Begin standing tall with the hips and knees extended.','The hips, knees, ankles and trunk share the descent.','The hips descend below knee level while the feet stay planted.'],b:['Start standing with a pronounced lumbar arch.','As the knees bend, the thighs rotate forward relative to the pelvis.','The pelvis rolls back around the femoral heads. The hips gain depth as the angle between the pelvis and thigh opens slightly.']},
  source:'Jamie Smith course slides 14 and 59. Slide 59 presents butt wink as proximal reorientation and illustrates a pelvic tuck away from anterior tilt near the bottom. Updated course deck: slides 15 and 43. Knee tracking references: Does the femur roll-back with flexion? (PMID 15330038) and In vivo patellar tracking (PMID 18327809).',
  note:'In Extension Bias, follow the pelvis and thigh together near the bottom. As the knees continue bending and the hips descend, the pelvis rolls back around the femoral heads and opens the hip angle slightly. The trunk adjusts to keep the shaft over the foot. The timing and size of this motion vary with the lifter and the squat setup. These joint paths are illustrative.'
 },
 press:{
  title:'Seated Dumbbell Press',labels:['Feet on Floor','Feet on Raised Support'],ends:['Rack','Overhead'],view:'oblique',
  captions:{a:['Sit against the slightly reclined backrest with the feet supported.','The upper arms rise as the elbows straighten and the scapulae rotate upward.','Finish with the upper arms overhead and the dumbbells above the shoulders.'],b:['With the feet on the raised support, follow the pelvic tuck against the transparent backrest.','The upper arms rise while the pelvis and ribcage stay visible through the backrest.','The arms reach overhead as the elbows straighten.']},
  source:'Rami’s proposed overhead press comparison. Jamie Smith slides 61–62 show scapular protraction with posterior ribcage shift in a feet up machine chest press. That source is not an overhead press demonstration.',
  note:'The transfer to overhead pressing and the stronger PPT are teaching extrapolations. Raised feet do not automatically produce this response or improve overhead range. Ribcage translation, regional rib expansion and thoracic flexion remain distinct.'
 },
 row:{
  title:'Seated Machine Row',labels:['Feet on Floor','Feet on Raised Support'],ends:['Reach','Pull'],view:'side',
  captions:{a:['Begin with straight arms and the shoulders reaching forward.','The upper arms travel back as the elbows bend.','The upper arms finish behind the trunk, showing shoulder extension.'],b:['With the pelvis tucked, reach forward on straight arms.','The upper arms move back while the scapulae travel around the ribcage.','The shoulders extend as the upper arms finish behind the trunk.']},
  source:'Rami’s proposed row comparison, using Jamie Smith’s relative motion and system framework. Slides 61–62 link scapular protraction and posterior ribcage shift; the illustrated exercise there is a machine chest press.',
  note:'Both setups use the same seat and cable anchor. With the feet on the raised support, the modeled pelvis and trunk change position. The handle starts lower and follows a different path during the pull.'
 },
 pullup:{
  title:'Pull-Up',labels:['Stacked Hang','Slight Arch'],ends:['Hang','Top'],view:'side',
  captions:{a:['Begin in a long-arm hang with the upper arms overhead.','The upper arms move down relative to the trunk as the body rises.','The upper arms approach the trunk as the elbows finish the pull.'],b:['The upper back extends slightly and the chest lifts before the pull.','Keep the small upper-back arch visible as the upper arms move down and back.','Fixed hands, a small thoracic arch and upper arms near the trunk.']},
  source:'Rami’s proposed initiation comparison. The reviewed Jamie material does not directly demonstrate this exact comparison. Prinold and Bull (2016) examine pull-up grip techniques rather than stacked versus slightly arched initiation.',
  note:'The arch is localized mainly to the upper back, without a large lumbar arch or kipping swing. This comparison does not establish greater mechanical efficiency or superior muscle recruitment.'
 }
};

window.azAppliedScenes.dips={
 title:'Bar Dips',labels:['Arm Motion','Whole Chain'],ends:['Top','Bottom'],view:'side',
 captions:{a:['Begin supported above the bars with the feet suspended.','The elbows bend as the upper arms move behind the trunk.','At the bottom, the shoulders are in extension and the elbows remain bent.'],b:['Begin tall above the bars, with bent knees and suspended feet.','The chest inclines forward as the elbows bend and the upper arms move behind the trunk.','At the bottom, the trunk leans forward and the rib cage keeps its shape.']},
 source:'McKenzie et al. (2022), Bench, Bar, and Ring Dips: Do Kinematics and Muscle Activity Differ? The study measured thoracic lean relative to vertical, elbow flexion and shoulder extension.',
 note:'Whole Chain illustrates a dip with greater forward lean. The rib cage and sternum move with the thoracic spine. The study measured how far the thorax leaned as a segment. The spinal motion shown here is illustrative.'
};

window.azAppliedScenes.pushup={
 title:'Push-Up',wholeChainOnly:true,labels:['Arm Motion','Whole Chain'],ends:['Top','Bottom'],view:'side',
 captions:{a:['Begin supported on the hands and toes with straight elbows.','The elbows bend as the upper arms move relative to the trunk.','The chest touches the floor. Press through the palms to return to the top.'],b:['At the top, the pelvis tucks into PPT and the scapulae protract.','The pelvic tuck remains visible as the chest lowers between the arms.','The chest touches the floor with the pelvis still tucked. Press back up.']},
  source:'Rami’s course describes PPT with scapular protraction as a global flexion pattern and distinguishes fixed hands in a push-up from a supported torso in the bench press. Shin et al. (2018) describe the added protraction of a push-up plus after elbow extension.',
 note:'The toes extend together at the ball of the foot. The smaller joints within each toe keep their shape in this model. Pelvic tilt, ribcage position and scapular movement are displayed as distinct motions rather than as an automatic one-to-one coupling.'
};
window.azAppliedScenes.bench={
 title:'Bench Press',wholeChainOnly:true,labels:['Arm Motion','Whole Chain'],ends:['Top','Bottom'],view:'oblique',
 captions:{a:['Begin supine on the bench with the bar above the shoulders.','The upper arms lower beside the trunk as the elbows bend.','The bar is near the chest and the upper arms are beside the trunk.'],b:['The pelvis is in APT and the scapulae remain retracted against the bench.','Follow the visible scapulae holding relative retraction as the bar lowers.','The lumbar arch and supported pelvis remain visible near the bottom.']},
  source:'Jamie Smith’s course slide 63 links the traditional bench setup with scapular retraction, posterior scapular tilt and anterior ribcage shift. The APT and leg drive combination is Rami’s proposed teaching preset.',
 note:'This model shows one bench press setup. Leg drive is represented as a support cue, with no calculated force. The head, upper back and pelvis remain supported by the bench.'
};

window.azAppliedScenes.lunge={
 title:'Lunge',labels:['Front Leg Loading','Rear Leg Loading'],ends:['Top','Lower'],view:'oblique',
 captions:{
  a:['Right foot in front: shift toward the front support in this selected strategy.','The right side of the pelvis hikes slightly as the left side drops.','Follow the front leg supporting the descent, then driving the return.'],
  b:['The left foot is behind. The pelvis starts farther back.','The pelvis shifts and turns slightly toward the rear foot.','At the bottom, the pelvis sits closer to the rear foot, which is supported on the forefoot.']
 },
 source:'Rami’s proposed split stance comparison. Jamie Smith’s hip rotation continuum at 1:00 in Everyone NEEDS Hip Internal Rotation associates rotation toward a loaded hip with pelvic hike and medial foot pressure. It is not a universal forward or backward lunge rule.',
 note:'Right is the front leg and left is the rear leg. More Front Leg Loading shows a larger shift toward the front leg, a more pronounced front hip hike and a turn toward the front leg. Offload Front Leg shows the rear heel down and a stronger pelvic turn toward the rear leg. The highlighted foot indicates the intended support. These poses illustrate strategies without quantifying foot forces.'
};

window.azAppliedScenes.bulgarian_split_squat={
 title:'Bulgarian Split Squat',labels:['Front Leg Loading','Offload Front Leg'],ends:['Top','Lower'],view:'oblique',
 captions:{
  a:['Plant the right foot and keep the left foot supported on the bench. At the top, the right knee straightens more than the left.','As you lower, the right hip hikes and the chest turns a little farther toward the right leg than the pelvis.','At depth, the rear knee bends deeply and the front hip sits higher than the rear hip.'],
  b:['Set the left foot on the bench so it can share support with the front leg.','As you lower, let the rear hip travel toward the foot on the bench. The rear knee closes as the pelvis turns toward the rear leg.','At the same depth, compare how much closer the rear hip sits to the bench and how much more the rear knee bends.']
 },
 source:'Teaching comparison showing two ways to use the elevated rear foot in a Bulgarian split squat.',
 note:'The right foot stays planted and the left foot stays on the bench in both versions. Offload Front Leg illustrates using the bench to share support. The highlighted foot indicates the intended support. Foot forces are not measured.'
};

const bodyTypeCaptions=[
 'Compare the four setups with the plates on the floor. The feet and bar stay in place as hip height and trunk angle change.',
 'As the bar leaves the floor, the knees straighten and move back to make room for the shaft.',
 'After the shaft passes the knees, the hips move toward the bar and the torso comes upright.',
 'At lockout, compare two builds with the same torso length. The longer arms place the bar lower on the thighs.'
];
window.azAppliedScenes.deadlift_types={
 title:'Deadlift Body Types',wholeChainOnly:true,labels:['',''],ends:['Bar on floor','Lockout'],view:'side',
 captions:{a:bodyTypeCaptions,b:bodyTypeCaptions},
 source:'Four conventional deadlift examples use the same legs, bar and stance. Torso and arm lengths vary across the four builds. Each model holds its spinal curves as the hips and knees extend.',
 note:'Torso length varies by 10% and upper arm and forearm lengths by 9% around the model average. Leg lengths, grip width, plate size and starting bar position are shared. The knee and hip paths are illustrative. Each build shows one possible way to pull from the floor.'
};

const squatTypeCaptions=[
 'Choose two builds with the same torso length. Follow the hip joint and the bar as you lower each model.',
 'With the same stance and shin angle, a longer femur places the hips farther behind the bar. A shorter torso then needs more forward inclination to keep the bar over the midfoot.',
 'Both hip joints are below the knees. Switch builds here to compare trunk inclination at the same depth.'
];
window.azAppliedScenes.squat_types={
 title:'Back Squat Body Types',wholeChainOnly:true,labels:['',''],ends:['Standing','Full depth'],view:'side',
 captions:{a:squatTypeCaptions,b:squatTypeCaptions},
 source:'Four high bar back squats compare femur and torso length. The models share a stance, shin length and ankle motion.',
 note:'Parallel is at 80% of the slider. At full depth every hip joint reaches the same distance below its knee. These are illustrative builds.'
};

const squatComCaptions=[
 'Compare three complete setups. Heel height, load placement and trunk angle change together across the panels.',
 'Follow the vertical line from the blue dot to the floor or wedge as you change squat depth.',
 'Compare the knee and trunk positions in the deeper squat. All three models keep the line over the same point relative to the feet.'
];
window.azAppliedScenes.squatcom={
 title:'Squat COM Comparison',wholeChainOnly:true,labels:['',''],ends:['Stand','Full Squat'],view:'oblique',
 captions:{a:squatComCaptions,b:squatComCaptions},
 source:'Selected teaching models comparing a goblet squat, a back squat with heel elevation, and a safety bar squat. Hecker et al. (2019) examine safety bar squat mechanics. Lu et al. (2022) examine heel lift effects during barbell squats.',
 note:'Each setup uses the same illustrative 80 kg lifter and 20 kg load. Upper arm, forearm, thigh and shank centers lie at 43.6%, 43.0%, 43.3% and 43.3% of length from the proximal joint (Winter, Biomechanics and Motor Control of Human Movement, 2009). These adult male reference estimates and illustrative masses represent one teaching model. The model estimates their combined center of mass from the positions and assigned masses of the body segments and the weight. For the safety bar, the plate midpoint represents the full load, including the yoke and handles. Each posture is fitted to the same balance target underfoot. Compare these as complete setups. Several features change together, so the panels cannot isolate the effect of heel height. An individual lifter’s balance path and available depth can vary.'
};

(function(){
'use strict';
const modelCredits="<strong>Model credits</strong><br>The skull, pelvis, vertebrae, ribs, sternum, and bones of the limbs, hands and feet use simplified, fitted <a href=\"https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html\" target=\"_blank\" rel=\"noreferrer\">BodyParts3D</a> surfaces, © The Database Center for Life Science, <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noreferrer\">CC BY 4.0</a>. Three.js is licensed under MIT.";
const markup="<div id=\"lz-anatomy-zone\">\n<section class=\"azc-explorer\" aria-label=\"Interactive movement explorer\">\n      <div class=\"azc-toolbar\">\n        <div class=\"azc-pickers\">\n        <label class=\"azc-movement\" id=\"azc-body-field\">Body Movements<select id=\"azc-body-movement\" class=\"cursor-interaction\">\n          <option value=\"\" disabled selected>Choose A Body Movement</option>\n          <optgroup label=\"Pelvis &amp; Hip\"><option value=\"hike\">Pelvic Hike / Drop</option><option value=\"tilt\">Anterior / Posterior Pelvic Tilt</option><option value=\"hip\">Femoral Internal / External Rotation At The Hip</option></optgroup>\n          <optgroup label=\"Ribcage\"><option value=\"ribs\">Rib Motion During Breathing</option><option value=\"ribshift\">Posterior / Anterior Ribcage Shift</option></optgroup>\n          <optgroup label=\"Scapula\"><option value=\"scapula\">Protraction / Retraction</option></optgroup>\n          <optgroup label=\"Foot &amp; Ankle\"><option value=\"foot\">Pronation / Supination</option></optgroup>\n          <optgroup label=\"Whole Chain\"><option value=\"chain\">Pelvis, Ribcage &amp; Scapula</option></optgroup>\n        </select></label>\n        <label class=\"azc-movement is-active\" id=\"azc-exercise-field\">Exercises<select id=\"azc-exercise\" class=\"cursor-interaction\">\n          <option value=\"\" disabled>Choose An Exercise</option>\n          <option value=\"rdl\">Romanian Deadlift</option><option value=\"deadlift_types\">Deadlift Body Types</option><option value=\"squat\">Back Squat</option><option value=\"squat_types\">Back Squat Body Types</option><option value=\"squatcom\">Squat COM Comparison</option><option value=\"lunge\" selected>Lunge</option><option value=\"bulgarian_split_squat\">Bulgarian Split Squat</option><option value=\"press\">Seated Dumbbell Press</option><option value=\"row\">Seated Machine Row</option><option value=\"pullup\">Pull-Up</option><option value=\"dips\">Bar Dips</option><option value=\"pushup\">Push-Up</option><option value=\"bench\">Bench Press</option><option value=\"tension\">Tension &amp; DOF</option>\n        </select></label>\n        </div>\n      </div>\n      <div id=\"azc-tension-pane\" hidden></div>\n      <div class=\"azc-stage-area\">\n        <div class=\"azc-stage-title\"><h2 id=\"azc-title\">Lunge</h2><span id=\"azc-focus\">Right Front Leg Loading</span></div>\n        <div id=\"azc-stage\" role=\"img\" aria-label=\"Interactive schematic anatomy. Drag to rotate and scroll to zoom.\"></div>\n        <div id=\"azc-com-grid\" class=\"azc-com-grid\" hidden><section class=\"azc-com-panel\"><h3>Goblet Squat</h3><p>Dumbbell held at the chest</p><div class=\"azc-com-stage\" id=\"azc-com-cgoblet\" role=\"img\" aria-label=\"Goblet squat model\"></div></section><section class=\"azc-com-panel\"><h3>Heels Raised</h3><p>Bar on back, heels on a visible wedge</p><div class=\"azc-com-stage\" id=\"azc-com-cheels\" role=\"img\" aria-label=\"Heel elevated squat model\"></div></section><section class=\"azc-com-panel\"><h3>Safety Bar Squat</h3><p>The model places the 20 kg load at the midpoint between the plates.</p><div class=\"azc-com-stage\" id=\"azc-com-csafety\" role=\"img\" aria-label=\"Safety bar squat model\"></div></section></div><div id=\"azc-com-legend\" class=\"azc-com-legend\" hidden><span aria-hidden=\"true\"></span>The blue dot shows the lifter and load’s combined center of mass. Each posture is fitted to the same balance target underfoot.</div><div class=\"azc-stage-caption\"><span>Drag to rotate <b>·</b> Scroll to zoom</span><div class=\"azc-footer-details\"><span>Schematic anatomy</span><details id=\"azc-options\" class=\"azc-options\"><summary class=\"cursor-interaction\"><i data-lucide=\"sliders-horizontal\" aria-hidden=\"true\"></i>View &amp; Details</summary><div class=\"azc-options-panel\">\n          <label>Camera<select id=\"azc-camera\" class=\"cursor-interaction\"><option value=\"\" disabled>Custom angle</option><option value=\"front\">Front</option><option value=\"oblique\">Oblique</option><option value=\"side\">Side</option><option value=\"back\">Back</option><option value=\"top\">Superior (from above)</option><option value=\"bottom\">Inferior (from below)</option></select></label>\n          <label id=\"azc-side-field\">Focus Side<select id=\"azc-side\" class=\"cursor-interaction\"><option value=\"right\">Right</option><option value=\"left\">Left</option></select></label>\n          <label class=\"azc-check\"><input id=\"azc-labels\" type=\"checkbox\">Show Anatomy Labels</label>\n          <label class=\"azc-check\"><input id=\"azc-ghost\" type=\"checkbox\">Show Neutral Reference</label>\n          <div class=\"azc-camera-zoom\" role=\"group\" aria-label=\"Camera zoom\"><button type=\"button\" id=\"azc-zoom-out\" class=\"azc-textbutton cursor-interaction\">Zoom Out</button><button type=\"button\" id=\"azc-zoom-in\" class=\"azc-textbutton cursor-interaction\">Zoom In</button></div>\n          <button type=\"button\" id=\"azc-camera-reset\" class=\"azc-textbutton cursor-interaction\">Reset Camera</button>\n          <details id=\"azc-source\"><summary class=\"cursor-interaction\">Model &amp; Sources<i data-lucide=\"chevron-down\" aria-hidden=\"true\"></i></summary><p id=\"azc-source-text\"></p><p id=\"azc-source-note\"></p><p id=\"azc-reading\"></p><p>" + modelCredits + "</p></details>\n        </div></details></div></div>\n      </div>\n      <div class=\"azc-bottom\" role=\"group\" aria-label=\"Movement playback\">\n        <div class=\"azc-slider-row\"><span id=\"azc-negative\">Top</span><input id=\"azc-range\" type=\"range\" min=\"0\" max=\"100\" value=\"12\" step=\"1\" aria-label=\"Movement position\"><span id=\"azc-positive\">Lower</span></div>\n        <div class=\"azc-bottom-actions\"><button type=\"button\" id=\"azc-play\" class=\"azc-play cursor-interaction\" aria-pressed=\"false\"><i data-lucide=\"play\" aria-hidden=\"true\"></i><span>Play</span></button><button type=\"button\" id=\"azc-reset\" class=\"azc-reset cursor-interaction\"><i data-lucide=\"rotate-ccw\" aria-hidden=\"true\"></i>Reset</button></div>\n        <div class=\"azc-loading-controls\"><div class=\"azc-mode\" role=\"group\" aria-label=\"Loading strategy\"><button type=\"button\" class=\"cursor-interaction\" data-azc-mode=\"local\" aria-pressed=\"true\">Front Leg Loading</button><button type=\"button\" class=\"cursor-interaction\" data-azc-mode=\"chain\" aria-pressed=\"false\">Rear Leg Loading</button></div><button id=\"azc-split-stance-option\" type=\"button\" class=\"azc-hike-option cursor-interaction\" aria-pressed=\"false\">More Front Leg Loading</button></div>\n        <p id=\"azc-explanation\" aria-live=\"polite\">Right foot forward, left foot behind. Follow the shift toward the front leg.</p>\n        <span id=\"azc-mode-hint\">Illustrative comparison</span>\n      </div>\n    </section>\n</div>";
let muscleModulePromise = null;
let muscleModuleAttempt = 0;
function loadMuscleModule() {
  if (!muscleModulePromise) {
    const url = new URL(window.LZAnatomy.asset('muscle-lens.js'));
    // Browsers remember a failed import by URL. Only explicit retries need a new one.
    if (muscleModuleAttempt) url.searchParams.set('retry', String(muscleModuleAttempt));
    muscleModulePromise = import(url.href).catch(error => {
      muscleModulePromise = null;
      muscleModuleAttempt++;
      throw error;
    });
  }
  return muscleModulePromise;
}
window.LZAnatomyRuntime={modelCredits,mount(host,opts={}){
  host.innerHTML=markup;
  const root=host.querySelector('#lz-anatomy-zone');
  let viewer,tension=null,tensionActive=false;let comparisonViewers=[],comparisonFrame=0,viewerGeneration=0,comparisonActive=false,comparisonZoom=0,comparisonOrbit=null;const listeners=[];
  try{
  const q=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s));
  const stageArea=q('.azc-stage-area');
  const fullscreenButton=document.createElement('button');
  fullscreenButton.type='button';
  fullscreenButton.className='azc-fullscreen';
  const fullscreenDialog=document.createElement('dialog');
  fullscreenDialog.className='azc-screen-dialog';
  fullscreenDialog.setAttribute('aria-label','Expanded anatomy viewer');
  fullscreenButton.hidden=!document.fullscreenEnabled&&typeof fullscreenDialog.showModal!=='function';
  fullscreenButton.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path/></svg>';
  const fullscreenIcon=fullscreenButton.querySelector('path');
  const fullscreenStatus=document.createElement('span');
  fullscreenStatus.className='azc-screen-status';
  fullscreenStatus.setAttribute('role','status');
  stageArea.prepend(fullscreenButton,fullscreenStatus);
  const fullscreenActive=()=>document.fullscreenElement?.contains(fullscreenButton)||fullscreenDialog.open;
  function syncFullscreen(){
    const active=fullscreenActive();
    fullscreenButton.setAttribute('aria-label',active?'Exit fullscreen':'Enter fullscreen');
    fullscreenIcon.setAttribute('d',active
      ?'M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6'
      :'M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6');
  }
  function closeExpanded(){
    const target=fullscreenDialog.firstElementChild;
    if(!target)return;
    fullscreenDialog.close();
    target.classList.remove('azc-expanded');
    fullscreenDialog.replaceWith(target);
    fullscreenButton.focus({preventScroll:true});
  }
  async function toggleFullscreen(){
    const target=fullscreenButton.closest('.tf-model,.azc-explorer');
    if(!target)return;
    fullscreenStatus.textContent='';
    if(fullscreenDialog.open){closeExpanded();syncFullscreen();return;}
    if(document.fullscreenElement===target){await document.exitFullscreen();syncFullscreen();return;}
    try{
      await target.requestFullscreen();
    }catch{
      if(typeof fullscreenDialog.showModal==='function'&&target.isConnected){
        target.before(fullscreenDialog);
        fullscreenDialog.append(target);
        target.classList.add('azc-expanded');
        fullscreenDialog.showModal();
        fullscreenButton.focus({preventScroll:true});
      }else fullscreenStatus.textContent='Fullscreen is unavailable in this window.';
    }
    syncFullscreen();
  }
  listen(fullscreenDialog,'cancel',e=>{e.preventDefault();closeExpanded();syncFullscreen();});
  syncFullscreen();
  listen(fullscreenButton,'click',toggleFullscreen);
  listen(document,'fullscreenchange',syncFullscreen);
  const anatomy=window.azCleanSceneData,exercises=window.azAppliedScenes;
  function movementDefaults(movement) {
    const exercise = exercises[movement];
    const startsAtTop = ['squat','rdl','deadlift_types','squat_types'].includes(movement);
    const amount = movement === 'squatcom' ? 1 : exercise && !startsAtTop ? .12 : 0;
    return {
      movement, amount, mode: exercise || movement === 'chain' ? 'chain' : 'local',
      scenario: exercise?.wholeChainOnly || ['pullup','dips'].includes(movement) ? 'b' : 'a',
      bodyType:'longLong', squatBuild:'shortLong', side:'right',
      splitStanceOption:false, labels:false, ghost:false, minimal:true
    };
  }
  const state = movementDefaults('lunge');

  const muscleLessons = new Set([...Object.keys(anatomy), ...Object.keys(exercises)]);
  const muscleBar = document.createElement('div');
  muscleBar.className = 'azc-muscle-bar';
  const muscleTab = document.createElement('button');
  muscleTab.type = 'button';
  muscleTab.textContent = 'Add Muscle';
  muscleTab.setAttribute('aria-pressed','false');
  muscleBar.append(muscleTab);
  const inspection = document.createElement('div');
  inspection.className = 'azc-muscle-tools';
  inspection.setAttribute('role','group');
  inspection.setAttribute('aria-label','Muscle inspection');
  inspection.hidden = true;
  const muscleStatus = document.createElement('span');
  muscleStatus.className = 'azc-screen-status';
  muscleStatus.setAttribute('role','status');
  muscleStatus.setAttribute('aria-atomic','true');
  muscleBar.append(inspection, muscleStatus);
  const boneButton = document.createElement('button');
  boneButton.type = 'button';
  boneButton.setAttribute('aria-label','Hide or show bone');
  boneButton.setAttribute('aria-pressed','false');
  boneButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 14.4 14.4 6.5a3 3 0 1 1 5.2-2.1 3 3 0 1 1-2.1 5.2L9.6 17.5a3 3 0 1 1-5.2 2.1 3 3 0 1 1 2.1-5.2Z"/></svg>';
  inspection.append(boneButton);
  listen(boneButton,'click',() => {
    const models = lensViewers();
    if (!lensActive || !models.length) return;
    const first = models[0];
    const hidden = first.inspectMuscle('cutaway',undefined,comparison());
    syncMuscleSelection(first.inspectMuscle('selection'),first);
    boneButton.setAttribute('aria-pressed',String(hidden));
  });
  q('.azc-bottom-actions').after(muscleBar);
  let lensRequest = 0, lensActive = false, lensPending = false;
  let cameraBeforeLens = null;
  function lensViewers() {
    if (comparison()) return comparisonViewers.map(item => item.viewer);
    return viewer ? [viewer] : [];
  }
  function syncMuscleSelection(selection, source) {
    for (const model of lensViewers()) {
      if (model !== source) model.inspectMuscle('select',selection.key,comparison());
    }
    if (comparison()) syncComparisonMuscleFrame();
    boneButton.setAttribute('aria-pressed',String(Boolean(selection.key?.hiddenBone)));
    muscleStatus.textContent = selection.label;
  }
  function announceMuscleSelection() {
    if (!lensActive) return;
    const selection = lensViewers()[0]?.inspectMuscle('selection');
    if (selection) {
      boneButton.setAttribute('aria-pressed',String(Boolean(selection.key?.hiddenBone)));
      muscleStatus.textContent = selection.label;
    }
  }
  function showMuscleCameraPreset() {
    const menu = q('#azc-camera');
    const preset = {press:'front',row:'back'}[state.movement];
    if (state.movement === 'lunge' || state.movement === 'foot') menu.value = '';
    else menu.value = preset || defaultView();
  }
  function closeMuscleLens() {
    muscleStatus.textContent = '';
    lensRequest++;
    if (lensActive) for (const model of lensViewers()) model.setMuscleLens(null);
    if (cameraBeforeLens) {
      q('#azc-camera').value = cameraBeforeLens.view;
      comparisonZoom = cameraBeforeLens.zoom||0;
      comparisonOrbit = comparison()?cameraBeforeLens.orbit:null;
      cameraBeforeLens = null;
    }
    lensPending = lensActive = false;
    inspection.hidden = true;
    muscleTab.setAttribute('aria-pressed','false');
    muscleTab.removeAttribute('aria-busy');
    muscleTab.removeAttribute('aria-label');
    delete muscleTab.dataset.failed;
    for (const button of inspection.querySelectorAll('[aria-pressed]')) button.setAttribute('aria-pressed','false');
  }
  listen(muscleTab,'click',()=>toggleMuscle());
  async function toggleMuscle(saved){
    if (lensActive || lensPending) {
      closeMuscleLens();
      muscleStatus.textContent = 'Muscle layer closed';
      return;
    }
    const request = ++lensRequest, lesson = state.movement;
    lensPending = true;
    muscleTab.setAttribute('aria-busy','true');
    muscleStatus.textContent = 'Loading muscle layer';
    delete muscleTab.dataset.failed;
    try {
      const module = await loadMuscleModule();
      const create = await module.prepare(lesson);
      if (request !== lensRequest || destroyed) return;
      cameraBeforeLens = cameraRoute();
      comparisonZoom = 0;
      comparisonOrbit = null;
      lensActive = true;
      let entryCamera;
      for (const model of lensViewers()) {
        entryCamera=model.setMuscleLens(create, selection => syncMuscleSelection(selection, model), defaultView());
      }
      if (comparison()) syncComparisonMuscleFrame();
      if(entryCamera)q('#azc-camera').value=entryCamera.preset || '';
      else showMuscleCameraPreset();
      muscleStatus.textContent = 'Muscle layer open. Click a muscle to peel. Escape restores the muscles.';
      inspection.hidden = false;
      muscleTab.setAttribute('aria-pressed','true');
      muscleTab.removeAttribute('aria-label');
      const key=saved?.selection;
      if(Array.isArray(key?.peeled)&&Array.isArray(key?.inspection)){
        const first=lensViewers()[0];
        first.inspectMuscle('select',key,comparison());
        syncMuscleSelection(first.inspectMuscle('selection'),first);
      }
      restoreCamera(saved?.lensCamera);
    } catch (error) {
      if (request !== lensRequest || destroyed) return;
      closeMuscleLens();
      muscleTab.dataset.failed = 'true';
      muscleTab.setAttribute('aria-label','Retry Add Muscle');
      muscleStatus.textContent = 'Muscle layer unavailable. Activate Add Muscle to retry.';
      console.error('Add Muscle',error);
    } finally {
      if (request === lensRequest) { lensPending = false; muscleTab.removeAttribute('aria-busy'); }
    }
    rememberLesson();
  }
  const {lessons,stages,babyTime,duration}=window.azDevelopmentLessons;
  const development=()=>lessons[state.movement];
  const movementGroup=document.createElement('optgroup');movementGroup.label='Development & Locomotion';
  for(const [value,{title}] of Object.entries(lessons))movementGroup.append(new Option(title,value));
  q('#azc-body-movement').append(movementGroup);
  const balanceLegend=document.createElement('div');
  balanceLegend.className='azc-balance-legend';balanceLegend.hidden=true;
  for(const [symbol,title] of [['mass','Center of mass'],['projection','Floor projection'],['base','Floor support']]){
    const item=document.createElement('span'),key=document.createElement('i');
    key.className='azc-key-'+symbol;key.setAttribute('aria-hidden','true');item.append(key,title);balanceLegend.append(item);
  }
  q('.azc-stage-area').after(balanceLegend);
  const pelvisReading = ['Pelvic movement during gait', 'https://pubmed.ncbi.nlm.nih.gov/28297184/'];
  const scapulaReading = ['Functional anatomy of the scapula', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3811730/'];
  const readingByLesson = {
    hike: [pelvisReading],
    tilt: [pelvisReading],
    hip: [['Muscular actions at the hip', 'https://pubmed.ncbi.nlm.nih.gov/20118525/'], pelvisReading],
    ribs: [['Ribcage motion during breathing', 'https://doi.org/10.1002/ar.23503']],
    ribshift: [scapulaReading],
    scapula: [scapulaReading],
    foot: [
      ['Rearfoot and hip motion during walking', 'https://pubmed.ncbi.nlm.nih.gov/20621756/'],
      ['Foot pronation and lower limb alignment during standing', 'https://www.rinspo.jp/journal/2020/files/30-1/39-46.pdf']
    ],
    chain: [pelvisReading, scapulaReading],
    rdl: [['Conventional and Romanian deadlift mechanics', 'https://pubmed.ncbi.nlm.nih.gov/30662500/']],
    squat: [
      ['Femoral motion during knee flexion', 'https://pubmed.ncbi.nlm.nih.gov/15330038/'],
      ['Patellar tracking during knee flexion', 'https://pubmed.ncbi.nlm.nih.gov/18327809/']
    ],
    press: [['Seated and standing shoulder presses', 'https://pubmed.ncbi.nlm.nih.gov/23096062/']],
    row: [['Muscle activity during seated rows and pulldowns', 'https://pubmed.ncbi.nlm.nih.gov/15228624/']],
    pullup: [['Scapular movement across pull-up grips', 'https://pubmed.ncbi.nlm.nih.gov/26383875/']],
    dips: [['Bench, bar and ring dip mechanics', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9603242/']],
    pushup: [['Scapular muscle activity in a knee push-up plus', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6221737/']],
    bench: [['Leg drive and upper body muscle activity during bench press', 'https://www.hrpub.org/journals/article_info.php?aid=7784']],
    lunge: [['Trunk position in the forward lunge', 'https://pubmed.ncbi.nlm.nih.gov/18591759/']],
    bulgarian_split_squat: [['Force distribution in the rear foot elevated split squat', 'https://pubmed.ncbi.nlm.nih.gov/32796420/']],
    deadlift_types: [
      ['Standing shoulder, hip and knuckle heights', 'https://stacks.cdc.gov/view/cdc/218478/cdc_218478_DS1.pdf#page=33'],
      ['Conventional deadlift kinematics', 'https://pubmed.ncbi.nlm.nih.gov/10912892/'],
      ['IPF equipment specifications', 'https://www.powerlifting.sport/rules/codes/info/technical-rules']
    ],
    squat_types: [['Segment ratios and trunk lean in the back squat', 'https://pubmed.ncbi.nlm.nih.gov/28301442/']],
    squatcom: [
      ['Safety squat bar mechanics', 'https://pubmed.ncbi.nlm.nih.gov/30363042/'],
      ['Heel lift insoles during barbell squats', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9312299/']
    ]
  };
  function updateReading(movement) {
    const links = lessons[movement] ? [lessons[movement].link] : readingByLesson[movement] || [];
    const reading = q('#azc-reading');
    reading.replaceChildren();
    reading.hidden = !links.length;
    if (!links.length) return;
    const heading = document.createElement('strong');
    heading.textContent = 'Related reading';
    reading.append(heading);
    for (const [name, url] of links) {
      const link = document.createElement('a');
      link.href = url;
      link.textContent = name;
      link.target = '_blank';
      link.rel = 'noreferrer';
      reading.append(document.createElement('br'), link);
    }
  }
  function buildSelector(movement,label,builds,key){
    const group=document.createElement('div');
    group.className='azc-body-types';group.hidden=true;
    group.setAttribute('role','group');group.setAttribute('aria-label',label);
    for(const [id,build] of Object.entries(builds)){
      const button=document.createElement('button');button.type='button';button.textContent=build.label;
      button.dataset.bodyType=id;group.append(button);
      listen(button,'click',()=>{if(state.movement===movement){pause();state[key]=id;render();}});
    }
    return {movement,group,builds,key};
  }
  const selectors=[
    buildSelector('deadlift_types','Deadlift body type',window.azDeadliftBuilds,'bodyType'),
    buildSelector('squat_types','Back squat body type',window.azSquatBuilds,'squatBuild')
  ];
  q('.azc-stage-title').after(...selectors.map(s=>s.group));
  let playing=false,frame=0,last=0,direction=1,destroyed=false;
  let previousRibWidth=null,ribDirection=1;
  function listen(el,type,fn,options){el.addEventListener(type,fn,options);listeners.push(()=>el.removeEventListener(type,fn,options));}
  const comparison=()=>state.movement==='squatcom';
  const applied=()=>Boolean(exercises[state.movement]);
  const wholeChainOnly=()=>Boolean(exercises[state.movement]?.wholeChainOnly);
  function text(selector,value){const el=q(selector);if(el.textContent!==value)el.textContent=value;}
  function icons(){if(window.lucide)window.lucide.createIcons({attrs:{width:16,height:16}});}
  const short={hike:['Drop','Hike'],tilt:['Posterior Tilt','Anterior Tilt'],hip:['External','Internal'],ribs:['Exhale','Inhale'],ribshift:['Anterior','Posterior'],scapula:['Retract','Protract'],foot:['Supinate','Pronate'],chain:['Anterior Pattern','Posterior Pattern']};
  const transfers=['The head turns as the baby prepares to roll.','The baby brings the hands beneath the shoulders.','The chest lowers as the baby reaches forward.','The hips rise and the knees move under the trunk.','The hips settle back and the legs come forward into sitting.','The baby turns toward the rail, gathers the feet and reaches for support.','The baby releases the rail and shifts weight onto one foot.'];
  const returnCaptions={
    rdl:'The hips extend and the trunk rises as the bar returns toward the thighs.',
    squat:'As the body rises, the hips and knees extend and the feet stay planted.',
    squatcom:'Follow each combined center of mass as the lifters rise from the squat.',
    press:'The dumbbells lower toward the shoulders as the elbows bend and the upper arms descend.',
    row:'The elbows extend and the shoulder blades travel forward around the ribs as the handles return.',
    pullup:'The body lowers from the fixed bar. The elbows extend as the upper arms return overhead relative to the trunk.'
  };
  function detail(){
    if(state.movement==='lunge'&&state.splitStanceOption){
      return state.scenario==='a'?'Shift toward the front foot. The right hip hikes and the chest turns a little farther toward the right leg than the pelvis.'
        :'Keep the rear heel down as the pelvis opens toward the rear leg and the chest follows.';
    }
    const example=exercises[state.movement];
    if(state.movement==='squat_types')return squatTypeCaptions[state.amount<.015?0:state.amount>.985?2:1];
    if(state.movement==='deadlift_types')return bodyTypeCaptions[state.amount===0?0:state.amount===1?3:viewer?.deadliftAboveKnees?2:1];
    if(direction<0&&state.amount>.025&&state.amount<.999&&returnCaptions[state.movement])return returnCaptions[state.movement];
    if(direction<0&&state.amount>.025&&state.amount<.999){if(state.movement==='lunge')return state.scenario==='a'?'The front leg supports the return.':'Follow the pelvis back toward the starting position as the knees extend.';if(state.movement==='dips')return state.scenario==='b'?'The chest comes more upright as the elbows straighten.':'Shoulder flexion and elbow extension accompany the ascent.';if(state.movement==='pushup')return state.scenario==='b'?'The elbows straighten as the scapulae protract, with the pelvis kept tucked.':'The shoulders and elbows coordinate as the body rises from the fixed hands.';if(state.movement==='bench')return state.scenario==='b'?'The arms press the bar up as the feet push into the floor and the upper back stays supported.':'The upper arms move toward the starting position as the elbows straighten.';}if(example){
      if(state.movement==='squat'){
        const captions=example.captions[state.scenario];
        if(state.amount===0)return captions[0];
        if(state.scenario==='a')return captions[viewer?.squatBelowKnees?2:1];
        if(state.amount<.70)return captions[1];
        if(state.amount<.84)return 'Watch the pelvis begin to roll back around the femoral heads as the hips keep lowering.';
        return captions[2];
      }
      if(state.movement==='row')return example.captions[state.scenario][state.amount<.15?0:viewer?.rowPastTrunk?2:1];
      const endpoint=state.movement==='pushup'?1:.75;
      const phase=state.amount<.15?0:state.amount<endpoint?1:2;
      return example.captions[state.scenario][phase];
    }
    const p=state.amount>0,side=state.side==='right'?'right':'left',chain=state.mode==='chain';
    if(state.movement==='ribs'){
      if(state.amount===1)return 'Full inhalation. The ribcage is at its widest.';
      if(state.amount===-1)return 'Full exhalation. The ribcage is at its narrowest.';
      if(playing)return ribDirection>0?'Inhaling. The ribs rise and move outward.':'Exhaling. The ribs lower and move inward.';
      if(state.amount===0)return 'The ribcage is in its neutral position.';
      return p?'The ribs are raised and the ribcage is wider than at neutral.':'The ribs are lowered and the ribcage is narrower than at neutral.';
    }
    if(state.amount===0)return 'Neutral position.';
    switch(state.movement){
      case 'hike':return chain?(p?'Pelvic hike paired with hip internal rotation.':'Pelvic drop paired with hip external rotation.'):'The '+side+' side of the pelvis '+(p?'rises.':'lowers.');
      case 'tilt':return p?'The front of the pelvis tips forward and down about the hip centers. The femurs stay still.':'The front of the pelvis tips backward and up about the hip centers. The femurs stay still.';
      case 'hip':return 'The '+side+' femur turns '+(p?'inward, toward':'outward, away from')+' the midline at the hip. The pelvis stays still.';
      case 'ribshift':return 'The ribcage shifts '+(p?'backward':'forward')+(chain?(p?', paired with scapular protraction.':', paired with scapular retraction.'):' relative to the pelvis.');
      case 'scapula':return p?'The scapulae move around the ribcage into protraction.':'The scapulae move toward the spine into retraction.';
      case 'foot':return chain?(p?'Foot pronation, tibial and femoral internal rotation, and hip adduction.':'Foot supination, tibial and femoral external rotation, and hip abduction.'):'The '+side+' foot '+(p?'pronates as the arch lowers and midfoot ground contact broadens.':'supinates as the arch rises and medial ground contact narrows.');
      case 'chain':return chain?(p?'Posterior pelvic tilt, posterior ribcage shift and scapular protraction.':'Anterior pelvic tilt, anterior ribcage shift and scapular retraction.'):(p?'Posterior pelvic tilt, relative to the visible femurs.':'Anterior pelvic tilt, relative to the visible femurs.');
    }
  }
  function disposeComparison(){
    viewerGeneration++;cancelAnimationFrame(comparisonFrame);comparisonFrame=0;all('.azc-com-error').forEach(el=>el.remove());
    const previous=comparisonViewers;comparisonViewers=[];
    for(const item of previous)item.viewer.dispose();
    for(const id of ['cgoblet','cheels','csafety'])q('#azc-com-'+id).replaceChildren();
  }
  function comparisonState(id){return {...state,movement:id,mode:'chain',labels:false,ghost:false,view:q('#azc-camera').value,ascending:direction<0};}
  function syncComparisonMuscleFrame(){
    if(!lensActive||!comparison())return;
    // Fit all three body builds to one target after their poses have updated.
    let bounds=null,aspect=Infinity;
    for(const {viewer:model} of comparisonViewers){
      const panel=model.inspectMuscle('trackingBounds');
      if(!panel)continue;
      aspect=Math.min(aspect,panel.aspect);
      if(panel.bounds&&!panel.bounds.isEmpty()){
        if(bounds)bounds.union(panel.bounds);
        else bounds=panel.bounds.clone();
      }
    }
    for(const {viewer:model} of comparisonViewers)model.inspectMuscle('track',{bounds,aspect});
  }
  let muscleResizePending=false;
  function scheduleComparisonMuscleFrame(){
    if(muscleResizePending)return;
    muscleResizePending=true;
    queueMicrotask(()=>{muscleResizePending=false;syncComparisonMuscleFrame();});
  }
  function showCustomCameraAngle(){q('#azc-camera').value='';}
  function syncViewers(){
    if(comparison()){
      if(!comparisonActive){
        comparisonActive=true;comparisonZoom=0;comparisonOrbit=null;viewer?.dispose();viewer=null;disposeComparison();
        const generation=viewerGeneration,ids=['cgoblet','cheels','csafety'];let index=0;
        function createNext(){
          comparisonFrame=0;if(destroyed||!comparisonActive||generation!==viewerGeneration)return;
          const id=ids[index++],container=q('#azc-com-'+id);
          try{
            const model=window.createAnatomyViewer(container,comparisonState(id),{
              sharedMuscleCamera:true,
              onMuscleResize:scheduleComparisonMuscleFrame,
              onOrbit(yaw,pitch){
                showCustomCameraAngle();
                comparisonOrbit={yaw,pitch};
                for(const other of comparisonViewers)if(other.id!==id)other.viewer.setOrbit(yaw,pitch);
              },
              onZoom(factor){stepZoom(Math.log(factor)/Math.log(1.2));}
            });
            if(destroyed||!comparisonActive||generation!==viewerGeneration){model.dispose();return;}
            if(comparisonOrbit)model.setOrbit(comparisonOrbit.yaw,comparisonOrbit.pitch);
            if(comparisonZoom)model.zoomCamera(1.2**comparisonZoom);
            comparisonViewers.push({id,viewer:model});
            if(index<ids.length)comparisonFrame=requestAnimationFrame(createNext);
            else {muscleTab.disabled=false;restoreMuscle();}
          }catch(error){
            disposeComparison();pause();const notice=document.createElement('p');notice.setAttribute('role','alert');notice.className='azc-com-error';notice.textContent='The squat comparison could not load. Choose another movement and reopen it to retry.';q('#azc-com-grid').appendChild(notice);
          }
        }
        comparisonFrame=requestAnimationFrame(createNext);
      }else{
        for(const item of comparisonViewers)item.viewer.update(comparisonState(item.id),lensActive);
        if(lensActive)syncComparisonMuscleFrame();
      }
    }else{
      if(comparisonActive){comparisonActive=false;disposeComparison();}
      if(!viewer){viewer=window.createAnatomyViewer(q('#azc-stage'),{...state,view:q('#azc-camera').value,ascending:direction<0},{onOrbit:showCustomCameraAngle});}
      else viewer.update({...state,ascending:direction<0});
    }
  }
  function leaveTension(){if(!tensionActive)return;stageArea.prepend(fullscreenButton,fullscreenStatus);tension?.destroy();tension=null;tensionActive=false;root.classList.remove('azc-tension-active');q('#azc-tension-pane').hidden=true;}
  function openTension(saved){
    balanceLegend.hidden=true;
    if (tensionActive) { tension?.reset(); return; }
    pause();q('#azc-options').open=false;
    root.classList.remove('azc-build-active');
    viewer?.dispose();viewer=null;comparisonActive=false;disposeComparison();tensionActive=true;root.classList.add('azc-tension-active');q('#azc-tension-pane').hidden=false;q('#azc-body-movement').value='';q('#azc-exercise').value='tension';q('#azc-body-field').classList.remove('is-active');q('#azc-exercise-field').classList.add('is-active');
    root.anatomyExerciseState={...state,playing:false,section:'tension'};
    try{if(!window.LZAnatomyTension?.mount)throw Error('Tension & DOF could not load. Choose another movement and reopen it to retry.');tension=window.LZAnatomyTension.mount(q('#azc-tension-pane'),saved);
      q('.tf-model').append(fullscreenButton,fullscreenStatus);
    }catch(error){const notice=document.createElement('p');notice.setAttribute('role','alert');notice.textContent=error.message;q('#azc-tension-pane').replaceChildren(notice);}
  }
  function setCamera(value){comparisonOrbit=null;if(comparison())for(const item of comparisonViewers)item.viewer.setView(value);else viewer?.setView(value);}
  function stepZoom(step){
    if(!comparison()){viewer?.zoomCamera(1.2**step);return;}
    const next=Math.max(-6,Math.min(6,comparisonZoom+step)),factor=1.2**(next-comparisonZoom);
    comparisonZoom=next;for(const item of comparisonViewers)item.viewer.zoomCamera(factor);
  }
  function resetCamera() {
    comparisonZoom = 0;
    comparisonOrbit = null;
    const view = defaultView();
    for (const model of lensViewers()) model.resetCamera(view);
    if (lensActive) {
      if (comparison()) syncComparisonMuscleFrame();
      showMuscleCameraPreset();
    } else {
      q('#azc-camera').value = view;
      setCamera(view);
    }
  }
  function render(){
    if(destroyed||tensionActive)return;
    muscleBar.hidden = !muscleLessons.has(state.movement);
    muscleTab.disabled = comparison() && comparisonViewers.length !== 3;
    if(wholeChainOnly()){state.mode='chain';state.scenario='b';}
    const special=development(),baby=state.movement==='baby',chimp=state.movement==='chimp';
    balanceLegend.hidden=!baby;
    const timing=baby?babyTime(state.amount):null;
    const stage=baby?timing.stage+(timing.blend>=.5?1:0):0;
    const ex=exercises[state.movement],d=special||ex||anatomy[state.movement],chain=state.mode==='chain',neutral=state.amount===0;
    q('#azc-body-field').classList.toggle('is-active',!ex);q('#azc-exercise-field').classList.toggle('is-active',Boolean(ex));
    const scrub=q('#azc-range');
    scrub.min=ex||special?'0':'-100';scrub.step=baby?'.1':'1';
    scrub.value=String(baby?Math.round(state.amount*1000)/10:Math.round(state.amount*100));
    if(baby)scrub.setAttribute('aria-valuetext',Math.round(state.amount*duration)+' seconds, '+stages[stage][0]);
    else scrub.removeAttribute('aria-valuetext');
    all('[data-azc-mode]').forEach((b,i)=>{b.setAttribute('aria-pressed',String(ex?state.scenario===(i?'b':'a'):b.dataset.azcMode===state.mode));b.textContent=chimp?(i?'Pelvis':'Walking'):ex?ex.labels[i]:i?(['hip','tilt'].includes(state.movement)?'Whole Body':'Chain'):'Local';});
    q('.azc-mode').setAttribute('aria-label',chimp?'Comparison view':ex?'Setup comparison':'Movement mode');
    q('.azc-mode').hidden=wholeChainOnly()||baby;
    q('.azc-loading-controls').hidden=wholeChainOnly()||baby;

    const activeBuild=selectors.find(s=>s.movement===state.movement);
    root.classList.toggle('azc-build-active',Boolean(activeBuild));
    for(const selector of selectors){
      selector.group.hidden=selector!==activeBuild;
      if(!selector.group.hidden)for(const button of selector.group.children)
        button.setAttribute('aria-pressed',String(button.dataset.bodyType===state[selector.key]));
    }
    const lunge=state.movement==='lunge',splitOption=q('#azc-split-stance-option');
    splitOption.hidden=!lunge;
    splitOption.textContent=state.scenario==='a'?'More Front Leg Loading':'Offload Front Leg';
    splitOption.setAttribute('aria-pressed',String(lunge&&state.splitStanceOption));
    q('#azc-ghost').parentNode.hidden=Boolean(ex||special);q('#azc-labels').parentNode.hidden=comparison()||Boolean(special);
    q('#azc-stage').hidden=comparison();q('#azc-com-grid').hidden=!comparison();q('#azc-com-legend').hidden=!comparison();q('.azc-stage-area').classList.toggle('is-com',comparison());
    const label=special?d.title:state.movement==='ribs'?d.title:ex?ex.title:neutral?'Neutral Position':state.amount>0?d.positive:d.negative;
    text('#azc-title',label);
    const lower=!ex&&['hike','hip','foot'].includes(state.movement);
    text('#azc-focus',baby?stages[stage][0]:chimp?(chain?'Pelvic shape':'Walking cycle'):activeBuild?activeBuild.builds[state[activeBuild.key]].label:lunge?(state.splitStanceOption?splitOption.textContent:state.scenario==='a'?'Right Front Leg Loading':'Left Rear Leg Loading'):ex?ex.labels[state.scenario==='a'?0:1]:lower?(state.side==='right'?'Right side':'Left side'):state.movement==='chain'?'Pelvis, ribcage and scapula':'');
    q('#azc-focus').hidden=comparison()||!special&&!ex&&!lower&&state.movement!=='chain';q('#azc-side-field').hidden=!lower;
    text('#azc-negative',baby?'Lying on the back':special?(chimp&&chain?'Front view':'Start'):ex?ex.ends[0]:short[state.movement][0]);text('#azc-positive',baby?'First steps':special?(chimp&&chain?'Turned view':'Finish'):ex?ex.ends[1]:short[state.movement][1]);
    syncViewers();
    if(state.movement==='ribs'){
      const width=viewer.ribWidth;
      if(previousRibWidth!==null&&Math.abs(width-previousRibWidth)>1e-9)ribDirection=Math.sign(width-previousRibWidth);
      previousRibWidth=width;
    }else previousRibWidth=null;
    const explanation=baby?(timing.blend?transfers[timing.stage]:stages[stage][1]):chimp?(chain?
      'Compare the highlighted iliac blades. The human blades are shorter and curve around the sides of the body. The chimpanzee blades are taller and narrower. Turn the models to see the difference.':
      'Follow the points of contact. The human alternates support between the feet while the arms swing. The chimpanzee also bears weight through the knuckles, with a more inclined trunk and longer forelimbs.'):detail();
    text('#azc-explanation',explanation);text('#azc-source-text',d.source);text('#azc-source-note',chimp?'The chimpanzee skeleton is an illustrative reconstruction. The pelvis comparison shows relative shape at a common display scale.':baby?'The gold dot estimates whole body center of mass using illustrative fixed segment masses. Shading outlines the floor area between near-contact surfaces. The model illustrates movement and does not measure forces or predict falls.':d.note);
    text('#azc-mode-hint',baby?'Continuous sequence':chimp?(chain?'Comparative anatomy':'Locomotion comparison'):state.movement==='ribs'?'Ribs and sternum shown':state.movement==='rdl'?'Teal arrows show intended foot pressure':ex?(wholeChainOnly()?'Teaching example':'Illustrative comparison'):state.movement==='tilt'&&chain?'Whole body reference':state.movement==='hip'&&chain?'Whole body reference':state.movement==='foot'&&chain?'Loaded-leg example':chain?'Chain teaching preset':'Local view');
    q('#azc-stage').setAttribute('aria-label','Interactive schematic anatomy. '+label+'. '+explanation+' Drag to rotate and scroll to zoom.');
    root.anatomyExerciseState={...state,playing,section:'movement'};
  }
  function pause(value=false){playing=value;cancelAnimationFrame(frame);frame=0;last=0;q('#azc-play').innerHTML='<i data-lucide="'+(value?'pause':'play')+'" aria-hidden="true"></i><span>'+(value?'Pause':'Play')+'</span>';q('#azc-play').setAttribute('aria-pressed',String(value));icons();if(playing){if(development()){if(state.amount>=1)state.amount=0;direction=1;render();}else if(state.amount>.97)direction=-1;else if(state.amount<(applied()?.03:-.97))direction=1;frame=requestAnimationFrame(tick);}if(state.movement==='ribs'&&!tensionActive){ribDirection=direction;text('#azc-explanation',detail());q('#azc-stage').setAttribute('aria-label','Interactive schematic anatomy. '+detail()+' Drag to rotate and scroll to zoom.');}root.anatomyExerciseState={...state,playing,section:tensionActive?'tension':'movement'};}
  function tick(now){if(!playing||destroyed)return;const software=comparison()?comparisonViewers.some(item=>item.viewer.isFallback):viewer?.isFallback;if(software&&last&&now-last<(comparison()?110:65)){frame=requestAnimationFrame(tick);return;}const elapsed=last?(now-last)/1000:0;last=now;if(development()){
    // Keep the next support change visible when a stalled tab resumes.
    const step=state.movement==='baby'?Math.min(elapsed,.25)/duration:elapsed/4;
    state.amount=Math.min(1,state.amount+step);if(state.amount===1)pause();render();if(playing)frame=requestAnimationFrame(tick);return;}
    // Advance by wall time even if a device renders slowly. Folding a full
    // round trip preserves time left over when a frame crosses an endpoint.
    const exercise = applied(), minimum = exercise ? 0 : -1, span = 1 - minimum;
    const position = state.amount - minimum;
    const path = direction > 0 ? position : 2 * span - position;
    const next = (path + Math.max(0,elapsed) * (exercise ? .20 : .28)) % (2 * span);
    state.amount = minimum + (next <= span ? next : 2 * span - next);
    direction = next < span ? 1 : -1;
    render();frame=requestAnimationFrame(tick);
  }
  function setAmount(value){direction=value<state.amount?-1:1;pause();state.amount=Math.max(applied()||development()?0:-1,Math.min(1,value));render();}
  function defaultView(){if(development())return state.movement==='chimp'&&state.mode==='chain'?'front':'oblique';if(applied())return exercises[state.movement].view;return ['tilt','ribshift'].includes(state.movement)?'side':state.movement==='scapula'?'back':state.movement==='hip'?'oblique':state.movement==='foot'?(state.mode==='chain'?'front':'oblique'):'front';}
  function cameraRoute(){
    const view=q('#azc-camera').value;
    if(comparison())return {view,zoom:comparisonZoom,orbit:comparisonOrbit};
    const angle=viewer?.debugCamera?.();
    return {view,orbit:view?null:{yaw:angle?.yaw,pitch:angle?.pitch},distance:angle?.distance,width:root.clientWidth};
  }
  function restoreCamera(camera){
    if(!camera)return;
    const menu=q('#azc-camera'),orbit=camera.orbit;
    if(camera.view&&[...menu.options].some(option=>option.value===camera.view)){
      menu.value=camera.view;setCamera(camera.view);
    }else if(Number.isFinite(orbit?.yaw)&&Number.isFinite(orbit?.pitch)){
      menu.value='';
      if(comparison())comparisonOrbit=orbit;
      for(const model of lensViewers())model.setOrbit(orbit.yaw,orbit.pitch);
    }
    if(comparison()){
      if(Number.isFinite(camera.zoom)&&camera.zoom)stepZoom(camera.zoom);
    }else if(camera.width===root.clientWidth&&Number.isFinite(camera.distance)&&camera.distance>0){
      const distance=viewer?.debugCamera?.().distance;
      if(distance&&Math.abs(distance-camera.distance)>.0001)viewer.zoomCamera(camera.distance/distance);
    }
  }
  function anatomyRoute(){
    if(tensionActive)return {movement:'tension',lesson:tension?.route?.()};
    const muscle=lensActive?lensViewers()[0]?.inspectMuscle('selection')?.key:null;
    return {...state,direction,camera:cameraBeforeLens||cameraRoute(),muscle:lensActive||lensPending,
      selection:muscle,lensCamera:lensActive?cameraRoute():null};
  }
  function rememberLesson(){
    if(!destroyed)opts.onRoute?.(anatomyRoute(),'replace');
  }
  function restoreSetup(saved){
    if(Number.isFinite(saved.amount))state.amount=Math.max(applied()||development()?0:-1,Math.min(1,saved.amount));
    direction=saved.direction===-1?-1:1;
    if(!applied()&&['chain','local'].includes(saved.mode))state.mode=saved.mode;
    if(applied()&&saved.scenario==='b')state.scenario='b';
    if(saved.side==='left')state.side='left';
    for(const {key,builds} of selectors)if(Object.hasOwn(builds,saved[key]))state[key]=saved[key];
    for(const key of ['splitStanceOption','ghost','labels'])state[key]=saved[key]===true;
  }
  let pendingLens=null;
  function restoreMuscle(){
    if(!pendingLens||muscleTab.disabled)return;
    const saved=pendingLens;pendingLens=null;
    toggleMuscle(saved);
  }
  function selectMovement(value,saved) {
    pendingLens=null;
    if (value === 'tension') {
      closeMuscleLens();
      openTension(saved?.lesson);
      return;
    }
    if (!anatomy[value] && !exercises[value] && !lessons[value]) return;
    closeMuscleLens();
    leaveTension();
    pause();
    direction = ribDirection = 1;
    previousRibWidth = null;
    Object.assign(state, movementDefaults(value));
    if(saved)restoreSetup(saved);
    q('#azc-body-movement').value = applied() ? '' : value;
    q('#azc-exercise').value = applied() ? value : '';
    q('#azc-side').value = state.side;
    q('#azc-labels').checked = state.labels;
    q('#azc-ghost').checked = state.ghost;
    q('#azc-options').open = q('#azc-source').open = false;
    q('#azc-camera').value = defaultView();
    updateReading(value);
    if (comparison() && q('.azc-com-error')) comparisonActive = false;
    render();
    resetCamera();
    if(saved){
      restoreCamera(saved.camera);
      if(saved.muscle&&muscleLessons.has(value)){pendingLens=saved;restoreMuscle();}
    }
  }
  listen(q('#azc-body-movement'),'change',e=>selectMovement(e.target.value));listen(q('#azc-exercise'),'change',e=>selectMovement(e.target.value));
  all('[data-azc-mode]').forEach(b=>listen(b,'click',()=>{if(wholeChainOnly())return;if(state.movement==='chimp'){pause();state.amount=0;state.mode=b.dataset.azcMode;render();const view=defaultView();q('#azc-camera').value=view;setCamera(view);return;}if(applied()){const next=b.dataset.azcMode==='local'?'a':'b';if(next!==state.scenario)state.splitStanceOption=false;state.scenario=next;state.mode='chain';}else state.mode=b.dataset.azcMode;render();announceMuscleSelection();if(!lensActive&&state.movement==='foot'){const view=defaultView();q('#azc-camera').value=view;setCamera(view);}}));
  listen(q('#azc-split-stance-option'),'click',()=>{if(state.movement!=='lunge')return;state.splitStanceOption=!state.splitStanceOption;render();});
  listen(q('#azc-side'),'change',e=>{state.side=e.target.value;render();announceMuscleSelection();if(!lensActive&&['foot','hip'].includes(state.movement)&&q('#azc-camera').value==='oblique')setCamera('oblique');});
  listen(q('#azc-range'),'input',e=>setAmount(Number(e.target.value)/100));
  listen(q('#azc-play'),'click',()=>pause(!playing));listen(q('#azc-reset'),'click',()=>{if(tensionActive)tension?.reset();else selectMovement(state.movement);});
  listen(q('#azc-camera'),'change',e=>setCamera(e.target.value));
  listen(q('#azc-zoom-in'),'click',()=>stepZoom(-1));listen(q('#azc-zoom-out'),'click',()=>stepZoom(1));
  listen(q('#azc-camera-reset'),'click',resetCamera);
  listen(q('#azc-labels'),'change',e=>{state.labels=e.target.checked;render();});listen(q('#azc-ghost'),'change',e=>{state.ghost=e.target.checked;render();});
  function openViewDetails(){return q('.azc-footer-details > details[open]');}
  listen(root,'click',e=>{
    const menu=openViewDetails();
    if(menu&&!menu.contains(e.target))menu.open=false;
  });
  listen(root,'keydown',e=>{
    const menu=openViewDetails();
    if(e.key==='Escape'&&menu){
      e.preventDefault();e.stopPropagation();
      menu.open=false;
      menu.querySelector('summary').focus({preventScroll:true});
    }else if(e.key==='Escape'&&fullscreenActive()){
      e.preventDefault();e.stopPropagation();
      toggleFullscreen();
    }
  });
  listen(document,'visibilitychange',()=>{if(document.hidden && !tensionActive)pause();});
  // Restore a paused lesson, with the same setup, without adding a new history step for each adjustment.
  const saved=opts.route,lesson=saved?.movement;
  if(lesson==='tension'||[anatomy,exercises,lessons].some(group=>Object.hasOwn(group,lesson)))selectMovement(lesson,saved);
  else selectMovement(state.movement);
  for(const type of ['click','change','pointerup','keyup'])listen(root,type,rememberLesson);
  let saveTimer;
  function queueLesson(){clearTimeout(saveTimer);saveTimer=setTimeout(rememberLesson,160);}
  for(const type of ['input','wheel'])listen(root,type,queueLesson,{passive:true});
  listeners.push(()=>clearTimeout(saveTimer));

  return {
    route:anatomyRoute,
    flush:async()=>{},
    destroy(){
      if(destroyed)return;
      destroyed=true;playing=false;cancelAnimationFrame(frame);frame=0;
      for(const remove of listeners.splice(0))remove();
      tension?.destroy();tension=null;viewer?.dispose();viewer=null;comparisonActive=false;disposeComparison();
      delete root.anatomyExerciseState;
      if(root.parentNode===host)host.replaceChildren();
    }
  };

  }catch(error){for(const remove of listeners.splice(0))remove();tension?.destroy();viewer?.dispose();for(const item of comparisonViewers)item.viewer.dispose();cancelAnimationFrame(comparisonFrame);host.replaceChildren();throw error;}
}};
})();
