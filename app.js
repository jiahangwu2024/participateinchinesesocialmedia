// ══ COMPARE THE THREE VIDEOS (unit project) ══
var CMP=[
 {tag:'一定有的阶段 Required stages',cn:'哪些阶段三个视频都有？',en:'Which stages do all three videos have?',
  opts:[['挑战设定，和至少一轮「挑战过程 → 结果」','The Challenge set-up and at least one Challenge process → Result round',1],['打招呼和准备','Greeting and Preparation'],['预告和结尾','Preview and Closing'],['动机和打招呼','Motivation and Greeting']],
  fb:['对。一条挑战视频一定要说清：挑战什么、怎么试、结果怎样。其他阶段都可以有，也可以没有。','Right. Every challenge video must show what the challenge is, how it is tried, and how it turns out. The other stages are optional.']},
 {tag:'可以选的阶段 Optional stages',cn:'「准备」阶段（染发、画眉、戴美瞳）只在哪个视频里有？',en:'The Preparation stage (dyeing hair, eyebrows, contacts) appears in which video?',
  opts:[['只有铁蛋','Only Tiedan’s',1],['三个都有','All three'],['只有超市','Only the supermarket video']],
  fb:['对。准备是为挑战做的事，本身不被测试。嗦粉和超市一开始就进入挑战。','Right. Preparation gets ready for the test but is not tested itself. The noodle and supermarket videos go straight into the challenge.']},
 {tag:'可以选的阶段 Optional stages',cn:'哪个视频一开头先放最精彩的片段，当作「预告」？',en:'Which video opens with its most dramatic moments as a Preview?',
  opts:[['超市','The supermarket video',1],['铁蛋','Tiedan’s'],['嗦粉','The noodle video']],
  fb:['对。预告是吸引人看下去的钩子，可以用，也可以不用。','Right. A preview is a hook to keep people watching. You can use one or not.']},
 {tag:'重复 Rounds',cn:'三个视频的「挑战过程 → 结果」各重复了几轮？',en:'How many Challenge process → Result rounds does each video have?',
  opts:[['铁蛋两轮（孩子、丈母娘）；嗦粉每天一轮，七天；超市一轮购物，再每样食物一轮','Tiedan: two (children, mother-in-law); noodles: one a day for seven days; supermarket: one for shopping, then one per item',1],['三个都只有一轮','One round each'],['三个都是七轮','Seven rounds each']],
  fb:['对。轮数由挑战决定：测试几个人、几天，还是几样东西。','Right. The challenge decides the rounds: how many people, days, or items are tested.']},
 {tag:'两个方向 Two directions',cn:'哪个视频是「带来自己的文化」，而不是「走向中国文化」？',en:'Which video brings the creator’s own culture to Chinese viewers, rather than moving toward Chinese culture?',
  opts:[['超市：介绍德国食物','The supermarket video: introducing German food',1],['铁蛋：想变得像中国人','Tiedan: trying to look Chinese'],['嗦粉：适应广西米粉','Noodles: getting used to Guangxi noodles']],
  fb:['对。铁蛋和嗦粉往中国文化走，看外国人能不能适应；超市把自己的文化带给中国观众，他是向导。','Right. Tiedan and the noodle video move toward Chinese culture; the supermarket video brings his own culture to Chinese viewers, with him as the guide.']},
 {tag:'跟谁说话 Whom they talk to',cn:'哪个视频几乎所有话都对观众说，而且画面常常只有食物、没有人？',en:'In which video does the creator talk to viewers almost all the time, with the camera often showing only the food?',
  opts:[['超市','The supermarket video',1],['铁蛋','Tiedan’s'],['三个都一样','All three are the same']],
  fb:['对。铁蛋的视频里很多是一家人互相说话，观众在旁边看；越是介绍东西，越多对观众说。','Right. In Tiedan’s video the family often talk to each other while viewers watch; the more a video introduces things, the more it talks to viewers.']},
 {type:'think',tag:'想一想 Think',cn:'如果你拍一个挑战视频，哪些阶段一定要有？哪些可以按你的挑战来选？你想往哪个方向？',en:'If you film a challenge video, which stages must it have, and which can you choose to fit your challenge? Which direction do you want to take?'}];
function cmpPicks(){return S.cmpPick||(S.cmpPick={});}
function cmpLeft(){var p=cmpPicks();return CMP.filter(function(q,i){return q.type!=='think'&&p[i]==null;}).length;}
function cmpDone(){return cmpLeft()===0;}
function goCmp(){document.getElementById('lvbadge').textContent='发帖 Post';cmpRender();show('s-cmp');}
function cmpRender(){qRender('cmp-list',CMP,cmpPicks(),S.cmpNote||{},'cmpPick','cmpNoteSet','cmpq-','<button type="button" class="pbtn" style="margin-top:6px" onclick="cmpNext()">下一步：认识视频笔记 <span>Next: anatomy of a note</span> →</button>');
  var l=cmpLeft();document.getElementById('cmp-left').textContent=l?('还有 '+l+' 题没选 · '+l+' left'):'';}
function cmpPick(i,j){var p=cmpPicks();if(p[i]!=null)return;p[i]=j;S.cmpPick=p;save();var ok=!!CMP[i].opts[j][2];try{playJudge(ok);}catch(e){}
  cmpRender();var q=document.getElementById('cmpq-'+i);if(q&&q.scrollIntoView)q.scrollIntoView({block:'nearest',behavior:'smooth'});}
function cmpNoteSet(i,v){S.cmpNote=S.cmpNote||{};S.cmpNote[i]=v;save();}
function cmpNext(){var n=cmpLeft();if(n>0){guideSay('think','还有 '+n+' 题没选，先做完再继续。','There are still '+n+' to choose. Finish them first.',5000);return;}tJump('postintro');}
// generic question list renderer (used by the compare task)
function qRender(elId,items,p,notes,pickFn,noteFn,idp,tail){
  document.getElementById(elId).innerHTML=items.map(function(q,i){
    var h='<div class="card cc-q" id="'+idp+i+'"><span class="cc-tag'+(q.type==='think'?' think':'')+'">'+esc(q.tag)+'</span><div class="cc-cn">'+esc(q.cn)+'<span class="en-x">'+esc(q.en)+'</span></div>';
    if(q.type==='think')return h+'<div class="cc-hint">没有标准答案，课上一起讨论。可以先写下你的想法。<span class="en-x">There is no single answer; we will discuss it in class.</span></div><textarea class="pl-in" rows="3" placeholder="我的想法…… My thoughts…" oninput="'+noteFn+'('+i+',this.value)">'+esc(notes[i]||'')+'</textarea></div>';
    var pk=p[i];h+='<div class="cc-opts">'+q.opts.map(function(o,j){var c='';if(pk!=null){if(o[2])c=' ok';else if(j===pk)c=' no';}return '<button type="button" class="cc-opt'+c+'"'+(pk!=null?' disabled':'')+' onclick="'+pickFn+'('+i+','+j+')">'+esc(o[0])+'<span class="en-x">'+esc(o[1])+'</span></button>';}).join('')+'</div>';
    if(pk!=null){var ok=!!q.opts[pk][2];h+='<div class="cc-fb">'+(ok?'':'正确答案已标出。 ')+esc(q.fb[0])+'<span class="en-x">'+(ok?'':'The right answer is marked. ')+esc(q.fb[1])+'</span></div>';}
    return h+'</div>';}).join('')+tail;}
// Unit project copy refers to Lessons 1–3; unlock tracking remains unchanged.
function vidFin(n){return courseStats(n).every(Boolean);}
function unitCount(){var k=0;[1,2,3].forEach(function(n){if((n===1||COURSES[n])&&vidFin(n))k++;});return k;}
function unitReady(){return unitCount()>=3;}
function likesNext(){if(unitReady()){openUnitProject();return;}goChallengeVideos();
}
// ══ CREATOR'S CHOICES (Lesson 2) — based on the pilot analysis of V01–V03 ══
// Each item: mc (one correct option, feedback) or think (open question, discussed in class).
var CHOICES={
 1:[
  {tag:'成功标准 Success criteria',cn:'铁蛋的挑战怎么算成功？',en:'How does Tiedan’s challenge count as passed?',
   opts:[['家人认不出他，把他当成中国陌生人','His family doesn’t recognise him and takes him for a Chinese stranger',1],['头发染得很黑','His hair is dyed very black'],['视频点赞很多','The video gets many likes'],['他说中文没有口音','He speaks Chinese with no accent']],
   fb:['对。挑战设定说「看看你们到底骗没骗我」：标准是他看起来像不像中国人，由家人来判断。','Right. The set-up says “let’s see whether you were fooling me”: the test is whether he looks Chinese, and his family decides.']},
  {tag:'每一轮的结果 Each round’s result',cn:'他试了两轮：先见孩子，再见丈母娘。结果怎么样？',en:'He tries twice: first with his children, then with his mother-in-law. How does each round turn out?',
   opts:[['两轮都失败了','Both rounds fail',1],['孩子认不出，丈母娘认出来了','The children don’t recognise him; his mother-in-law does'],['两轮都成功了','Both rounds succeed']],
   fb:['对。女儿马上喊「爸爸！」；丈母娘一看就笑，儿子说「这脸型就是太白了」。最后花字「伪装失败」。挑战过程和结果是成对出现的，重复了两次。','Right. His daughter calls “Daddy!” at once; his mother-in-law bursts out laughing, and his son says “the face is just too white”. Then the caption “伪装失败”. Process and Result come in pairs, twice.']},
  {tag:'他在跟谁说话？ Whom is he talking to?',cn:'准备阶段，他和老婆聊钱，然后说：「你看……文化上也是……妻管严呐！」这句话他是对谁说的？',en:'During the preparation he jokes with his wife about money, then says: “Look… culturally, too… henpecked!” Whom is this line for?',
   hint:['试试：回到视频这一段，先只听声音，再只看画面。他的眼睛什么时候转向镜头？','Try it: go back to this part of the video. Listen with sound only, then watch with the picture only. When do his eyes turn to the camera?'],
   opts:[['对老婆说','To his wife'],['对观众说','To the viewers',1],['对自己说','To himself']],
   fb:['对。他眼睛转向镜头、停顿，把笑话讲给观众听，老婆还在旁边。说的话和视线一起，把观众拉进来。','Right. He turns to the camera and pauses, telling the joke to the viewers while his wife is still beside him. Words and gaze together draw viewers in.']},
  {tag:'观众的位置 The viewer’s role',cn:'在「结果」阶段，家人互相说话，几乎不看镜头。这时观众是什么角色？',en:'In the Result stage, the family talk to each other and almost never look at the camera. What role do viewers have here?',
   opts:[['被问问题的人','People being asked questions'],['在旁边看家人反应的人','Onlookers watching the family react',1],['给铁蛋化妆的人','People doing his makeover']],
   fb:['对。打招呼和挑战设定时，他看着镜头跟观众说话；到了结果，观众在旁边看一家人的反应。同一条视频，观众的位置会变。','Right. In the greeting and set-up he looks at the camera and talks to viewers; in the Results, viewers watch the family react. Viewers’ role changes within one video.']},
  {tag:'突出 Highlighting',cn:'他说「不看我这一头黄毛」时，用手捋自己的头发。为什么？',en:'When he says “if you don’t look at my blond hair”, he strokes his hair. Why?',
   opts:[['突出这次挑战要改变的东西：黄头发','To highlight what the challenge will change: his blond hair',1],['头发乱了','His hair is messy'],['跟老婆打招呼','To greet his wife']],
   fb:['对。动作、花字和镜头常常用来突出挑战的关键：这里是黄头发，后面镜头还放大了他的眼睛。','Right. Gestures, captions and camera work often highlight what the challenge is about: here his blond hair; later the camera zooms in on his eyes.']},
  {tag:'他的「不同」 His difference',cn:'这条视频用了铁蛋和中国观众的什么「不同」？往哪个方向？',en:'Which difference between Tiedan and Chinese viewers does this video use, and in which direction?',
   opts:[['外貌：想变得像中国人（走向中国文化）','Appearance: trying to look Chinese (toward Chinese culture)',1],['口味：试着吃中国的东西（走向中国文化）','Taste: trying Chinese food (toward Chinese culture)'],['家乡文化：把自己的文化介绍给中国观众','Home culture: introducing his own culture to Chinese viewers']],
   fb:['对。笑点就来自改不掉的不同：「这脸型就是太白了」。他的「外国」不是缺点，而是视频好看的原因。','Right. The humour comes from the difference that stays: “the face is just too white”. Being foreign is not a weakness here; it is what makes the video work.']},
  {type:'think',tag:'想一想 Think',cn:'动机里，他在市场问别人：「你今年多大了？」「有老婆吗？」「你一个月赚多少钱儿？」，用来说明自己说话像「本地大爷大妈」。这是谁的说话方式？现在的年轻人会这样问陌生人吗？',en:'In the Motivation, he asks someone at a market: “How old are you?” “Do you have a wife?” “How much do you make a month?” to show he talks like “local uncles and aunties”. Whose way of talking is this? Would young people ask strangers this today?'}
 ],
 2:[
  {tag:'成功标准 Success criteria',cn:'「一周只嗦粉」怎么算成功？',en:'How does “only slurping rice noodles for a week” count as passed?',
   opts:[['七天每天都吃米粉，而且要「嗦」','Eat rice noodles every day for seven days, and slurp them',1],['吃遍广西所有的米粉','Eat every kind of noodle in Guangxi'],['一次都不拉肚子','Never get an upset stomach'],['每碗都打 10 分','Give every bowl 10 points']],
   fb:['对。标准有两个：每天都吃，而且要「嗦」。所以他会问「这个东西算嗦吗？」','Right. Two criteria: eat them every day, and slurp them. That’s why he asks “Does this count as slurping?”']},
  {tag:'每一轮 Each round',cn:'挑战过程和结果怎么重复？',en:'How do the Challenge process and Result repeat?',
   opts:[['每天一轮，一共七天','One round a day, seven days',1],['只试了一次','He tries only once'],['每家店试两次','Twice at every shop']],
   fb:['对。角上的「DAY n」标出每一轮；每天都有过程（吃）和结果（评价、打分）。','Right. “DAY n” in the corner marks each round; every day has a process (eating) and a result (evaluation and a score).']},
  {tag:'他在跟谁说话？ Whom is he talking to?',cn:'他问「这个是柳州螺蛳粉对吧？」，是在问谁？他是什么角色？',en:'When he asks “This is Liuzhou luosifen, right?”, whom is he asking, and what role does he take?',
   opts:[['问本地人；他是学习者，本地人是专家','Locals; he is a learner and they are the experts',1],['问观众；他是专家','Viewers; he is the expert'],['问自己；没有别人在','Himself; no one else is there']],
   fb:['对。他把大部分问题问给店员、老婆和表哥，让本地人当专家。','Right. He asks most questions to vendors, his wife and his cousin, treating locals as the experts.']},
  {tag:'突出 Highlighting',cn:'黄色字幕突出了「嗦粉」「老友粉」「酸笋最可怕的」。为什么突出这些？',en:'Yellow subtitles highlight “嗦粉”, “老友粉” and “酸笋最可怕的”. Why these?',
   opts:[['挑战关键词、地方菜名和评价','The challenge keyword, local dish names and evaluations',1],['它们都是难写的字','They are hard characters'],['随便选的','Chosen at random']],
   fb:['对。突出的词告诉观众：这次挑战考什么、吃的是什么、他觉得怎么样。你拍视频时也可以想：哪个词要突出？','Right. Highlighted words tell viewers what is tested, what he eats, and how he feels about it. When you film, ask: which word should I highlight?']},
  {tag:'他的「不同」 His difference',cn:'这条视频用了他和中国观众的什么「不同」？',en:'Which difference does this video use?',
   opts:[['口味：外国人受不受得了酸、辣、臭的米粉（走向中国文化）','Taste: can a foreigner handle sour, spicy, smelly noodles? (toward Chinese culture)',1],['外貌：想变得像中国人','Appearance: trying to look Chinese'],['家乡文化：介绍自己国家的食物','Home culture: introducing his own country’s food']],
   fb:['对。标题问「外国人受得了吗？」他说「可怕」「太酸」，这些负面评价不是不礼貌，而是视频好笑的地方。','Right. The title asks “Can a foreigner handle it?” Saying “terrible” or “too sour” isn’t rude here; it is part of the fun.']},
  {type:'think',tag:'想一想 Think',cn:'他先说「我听说很臭的」，吃完说「一点都不臭啊」，视频打破了一个说法。你还知道哪些对中国食物或外国人的说法？你能用一个挑战去测试吗？',en:'He says “I heard it really stinks”, then “It doesn’t stink at all”: the video tests and overturns a rumour. What other claims about Chinese food or foreigners do you know? Could you test one with a challenge?'}
 ],
 3:[
  {tag:'成功标准 Success criteria',cn:'「用 100 块逛德国超市」怎么算成功？',en:'How does “shopping in a German supermarket with 100 yuan” count as passed?',
   opts:[['不超过 100 块，而且买的东西好吃','Stay within 100 yuan, and buy food that tastes good',1],['买得越多越好','Buy as much as possible'],['只买中国食物','Buy only Chinese food'],['只买最贵的东西','Buy only the most expensive things']],
   fb:['对。两个标准：钱不超，东西好吃。所以买的时候评价价格（「太贵了」），吃的时候评价味道（「巨咸」）。','Right. Two criteria: stay on budget, and the food tastes good. So he evaluates price while shopping (“too expensive”) and taste while eating (“super salty”).']},
  {tag:'每一轮 Each round',cn:'挑战过程和结果怎么重复？',en:'How do the Challenge process and Result repeat?',
   opts:[['先买东西一轮，再每样吃一次','One round of shopping, then one round per item tasted',1],['每天一轮，七天','One round a day for seven days'],['只试了一次','Only one try']],
   fb:['对。每样食物都是一轮：拿出来、介绍、尝、评价。','Right. Each item is a round: show it, introduce it, taste it, evaluate it.']},
  {tag:'他在跟谁说话？ Whom is he talking to?',cn:'介绍食物时，他几乎所有话都是对谁说的？画面常常拍什么？',en:'When he introduces the food, whom are almost all his lines for, and what does the camera often show?',
   opts:[['对观众说；画面常常只拍食物','The viewers; the camera often shows only the food',1],['对店员说；画面拍店员','The shop assistant; the camera shows her'],['对家人说；画面拍家人','His family; the camera shows them']],
   fb:['对。他用话直接跟观众说，画面把食物放在观众眼前，让观众自己看。','Right. His words address viewers directly, while the camera puts the food in front of them to look at.']},
  {tag:'突出 Highlighting',cn:'他举起 100 块钱，手指比「14 欧」，还有花字「得省着点儿花」。这些是为了什么？',en:'He holds up the 100-yuan note, raises a finger for “14 euros”, and adds the caption “I have to spend carefully”. What for?',
   opts:[['让观众一直记得预算','To keep the budget in viewers’ minds',1],['说明他很有钱','To show he is rich'],['教观众换钱','To teach currency exchange']],
   fb:['对。预算是这次挑战的关键，所以一直让观众看得到。','Right. The budget is what the challenge tests, so it stays visible.']},
  {tag:'他的「不同」 His difference',cn:'这条视频用了他和中国观众的什么「不同」？',en:'Which difference does this video use?',
   opts:[['家乡文化：把德国食物介绍给中国观众（带来自己的文化）','Home culture: introducing German food to Chinese viewers (bringing his own culture)',1],['外貌：想变得像中国人','Appearance: trying to look Chinese'],['口味：试着吃中国的东西','Taste: trying Chinese food']],
   fb:['对。这一次，他的「外国」让他成了专家：他不是被测试的人，而是带观众逛超市的向导。','Right. This time being foreign makes him the expert: not the one being tested, but a guide for Chinese viewers.']},
  {type:'think',tag:'想一想 Think',cn:'他说「Kloßmasse……土豆棉签球」「像汤圆一样放到白开水」「果冻 duangduang 的那种东西」。他为什么保留德语词，又用中国的东西来比？什么时候混用语言帮观众看懂，什么时候反而让人看不懂？',en:'He says “Kloßmasse… potato cotton-swab balls”, “put them in boiling water like tangyuan”, “the duangduang jelly kind of thing”. Why keep the German word and also compare with Chinese things? When does mixing languages help viewers follow, and when does it make things harder?'}
 ]};
function ccItems(){return CHOICES[COURSE]||CHOICES[1];}
function ccPicks(){return S.ccPick||(S.ccPick={});}
function ccLeft(){var p=ccPicks();return ccItems().filter(function(q,i){return q.type!=='think'&&p[i]==null;}).length;}
function ccDone(){return ccLeft()===0;}
function goChoices(){document.getElementById('lvbadge').textContent='理解 Understand';renderChoices();show('s-choices');}
function renderChoices(){
  var el=document.getElementById('cc-list'),p=ccPicks(),notes=S.ccNote||{};
  el.innerHTML=ccItems().map(function(q,i){
    var h='<div class="card cc-q" id="ccq-'+i+'"><span class="cc-tag'+(q.type==='think'?' think':'')+'">'+esc(q.tag)+'</span>'
      +'<div class="cc-cn">'+esc(q.cn)+'<span class="en-x">'+esc(q.en)+'</span></div>';
    if(COURSE===1){
      var refs=[[11],[57,79],[29],[79],[9],[83],[6]][i]||[];
      refs.forEach(function(n){var num=SentenceGuide.at(n).idx;h+='<button type="button" class="vs-source" onclick="Study.open('+n+',true)">▶ 回听第 '+num+' 句 <span class="en-x">Replay line '+num+'</span></button>';});
    }
    if(q.hint)h+='<div class="cc-hint">'+esc(q.hint[0])+'<span class="en-x">'+esc(q.hint[1])+'</span></div>';
    if(q.type==='think'){
      h+='<div class="cc-hint">没有标准答案，课上一起讨论。可以先写下你的想法。<span class="en-x">There is no single answer; we will discuss it in class. Jot down your thoughts first.</span></div>'
        +'<textarea class="pl-in" rows="3" placeholder="我的想法…… My thoughts…" oninput="ccNote('+i+',this.value)">'+esc(notes[i]||'')+'</textarea>';
    }else{
      var picked=p[i];
      h+='<div class="cc-opts">'+q.opts.map(function(o,j){var cls='';if(picked!=null){if(o[2])cls=' ok';else if(j===picked)cls=' no';}
        return '<button type="button" class="cc-opt'+cls+'"'+(picked!=null?' disabled':'')+' onclick="ccPick('+i+','+j+')">'+esc(o[0])+'<span class="en-x">'+esc(o[1])+'</span></button>';}).join('')+'</div>';
      if(picked!=null){var ok=!!q.opts[picked][2];h+='<div class="cc-fb">'+(ok?'':'正确答案已标出。 ')+esc(q.fb[0])+'<span class="en-x">'+(ok?'':'The right answer is marked. ')+esc(q.fb[1])+'</span></div>';}
    }
    return h+'</div>';}).join('')
    +'<button type="button" class="pbtn" style="margin-top:6px" onclick="choicesNext()">完成第 2 课 <span>Finish Lesson 2</span> →</button>';
  var left=ccLeft();document.getElementById('cc-left').textContent=left?('还有 '+left+' 题没选 · '+left+' left'):'';
}
function ccPick(i,j){var p=ccPicks();if(p[i]!=null)return;p[i]=j;S.ccPick=p;save();
  var ok=!!ccItems()[i].opts[j][2];try{if(typeof playJudge==='function')playJudge(ok);}catch(e){}
  try{document.getElementById('guide').setAttribute('data-mood',ok?'happy':'oops');}catch(e){}
  renderChoices();var q=document.getElementById('ccq-'+i);if(q&&q.scrollIntoView)q.scrollIntoView({block:'nearest',behavior:'smooth'});}
function ccNote(i,v){S.ccNote=S.ccNote||{};S.ccNote[i]=v;save();}
function choicesNext(){var n=ccLeft();if(n>0){guideSay('think','还有 '+n+' 题没选，先做完再继续。','There are still '+n+' to choose. Finish them first.',5000);
  for(var i=0;i<ccItems().length;i++){var q=ccItems()[i];if(q.type!=='think'&&ccPicks()[i]==null){var c=document.getElementById('ccq-'+i);if(c&&c.scrollIntoView)c.scrollIntoView({block:'center',behavior:'smooth'});break;}}return;}
  finishL1();}

// ══ PLAN MY CHALLENGE (Lesson 3) ══
function goPlan(){document.getElementById('lvbadge').textContent='发帖 Post';var P=S.plan||{};
  ['diff','crit','rounds','aud'].forEach(function(k){var e=document.getElementById('pl-'+k);if(e)e.value=P[k]||'';});
  planMarkDir();show('s-plan');}
function planSave(){var P=S.plan||{};['diff','crit','rounds','aud'].forEach(function(k){var e=document.getElementById('pl-'+k);if(e)P[k]=e.value;});S.plan=P;save();planLeft();}
function planDir(v){var P=S.plan||{};P.dir=v;S.plan=P;save();planMarkDir();planLeft();}
function planMarkDir(){var d=(S.plan||{}).dir;document.querySelectorAll('#pl-dir .pl-opt').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-v')===d);});
  var t=document.getElementById('pl-tool');if(t)t.classList.toggle('pl-tool-on',d==='own');planLeft();}
function planDone(){var P=S.plan||{};return !!(P.dir&&(P.diff||'').trim()&&(P.crit||'').trim());}
function planLeft(){var e=document.getElementById('pl-left');if(!e)return;var P=S.plan||{},m=[];
  if(!(P.diff||'').trim())m.push('1');if(!P.dir)m.push('2');if(!(P.crit||'').trim())m.push('3');
  e.textContent=m.length?('还要填：第 '+m.join('、')+' 题 · Still to do: '+m.join(', ')):'';}

// ══ AUDIENCE CHECK (Lesson 4) ══
function goAud(){document.getElementById('lvbadge').textContent='评论 Comment';MyWork.audience();show('s-aud');}
function audDone(){return MyWork.done();}

// ── CONFIG — replace video URL here ─────────────────────────
var VIDEO_URL = 'https://xhslink.cn/o/65T2WFSXcZ7'; // the app's own share link (works on phones and computers)

document.getElementById('video-link-btn').href = VIDEO_URL;

var MARK_CHECK='<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg>';
// ── STATE ────────────────────────────────────────────────────
var S={fans:0,unlocked:[1],qIdx:0,qScore:0,qAns:false,qDraft:[],
       stagePick:null,stageAnswers:{},
       dmRound:0,dmScores:[0,0,0],dmTimers:[],
       checkedItems:{},
       qResults:[],quizDone:false,stageCorrect:null,dmDone:[false,false,false],dmWrong:[0,0,0],dmWrongItems:[[],[],[]],
       comment:'',commentChecked:false,l1Done:false,l2Done:false,name:''};

// ── SAVE / LOAD PROGRESS (this browser only) ──────────────────
var SAVE_KEY='navcsm-progress-v1';
var SAVE_FIELDS=['cardRound','practiceMapped','selfCheck','projectActive','quiet','lineMarks','lineNotes','listenProgress','listenSources','readAlong','cmpPick','cmpNote','ccPick','ccNote','plan','aud','cv','course','book','prStyle','prNew','goalXP','vid','day','hist','goalDay','recapWeek','learnedW','mist','shBest','f0ref','wk','ch','wallSeen','myWords','badges','newBadge','freeze','prBest','log','remT','rdPage','rdDone','rdAuto','visit','prRounds','games','gamesDone','scriptSeen','cardsDone','cardKnown','srs','prDay','prStreak','xp','stageVer','qPick','qIdx','qDraft','pg','stageMatch','modePicks','modeVer','whyPicks','formDone','fans','unlocked','qScore','qResults','quizDone','videoSeen','watchStep','vocabSaved','qStreak','postIntroSeen','postDone','post','peerDone','stageCorrect','dmScores','dmDone','dmWrong','dmWrongItems','checkedItems','commentFansGiven','postFansGiven','comment','commentChecked','commentImg','langResult','likeGuess','reply','replyTo','replyResult','l1Done','l2Done','name'];
function save(){
  if(typeof goalCheck==='function')goalCheck();
  try{var o={};SAVE_FIELDS.forEach(function(k){o[k]=S[k];});localStorage.setItem(SAVE_KEY,JSON.stringify(o));}catch(e){}
  try{localStorage.setItem('navcsm-courses-v1',JSON.stringify({course:S.course||1,cv:S.cv||{}}));}catch(e){}
  if(typeof taskDoneWatch==='function')setTimeout(taskDoneWatch,0);
}
function load(){
  try{var raw=localStorage.getItem(SAVE_KEY);if(!raw)return;var o=JSON.parse(raw);
    SAVE_FIELDS.forEach(function(k){if(o[k]!==undefined)S[k]=o[k];});}catch(e){}
  try{var c=JSON.parse(localStorage.getItem('navcsm-courses-v1')||'null');if(c){S.course=c.course||1;S.cv=c.cv||{};}}catch(e){}
}
function resetProgress(){
  if(!confirm('确定要清空所有进度重新开始吗？\nClear all progress and start over?'))return;
  try{localStorage.removeItem(SAVE_KEY);localStorage.removeItem('navcsm-courses-v1');}catch(e){}
  location.reload();
}

// ── BACKUP / RESTORE PROGRESS ─────────────────────────────────
// Progress lives only in this browser. A backup code (or file) lets students move it to a new phone,
// or recover it if Safari clears site data. Format: "NAVCSM1." + base64(deflate(JSON of all navcsm-* keys)).
function bkCollect(){var o={};for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf('navcsm-')===0)o[k]=localStorage.getItem(k);}return o;}
function bkB64(bytes){var s='';for(var i=0;i<bytes.length;i+=0x8000)s+=String.fromCharCode.apply(null,bytes.subarray(i,i+0x8000));return btoa(s);}
function bkUnB64(t){var s=atob(t),b=new Uint8Array(s.length);for(var i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return b;}
function bkPipe(bytes,stream){return new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer().then(function(b){return new Uint8Array(b);});}
function bkEncode(){save();var json=new TextEncoder().encode(JSON.stringify({v:1,t:Date.now(),d:bkCollect()}));
  if(typeof CompressionStream==='undefined')return Promise.resolve('NAVCSM0.'+bkB64(json));
  return bkPipe(json,new CompressionStream('deflate-raw')).then(function(z){return 'NAVCSM1.'+bkB64(z);});}
function bkDecode(code){code=String(code||'').replace(/\s+/g,'');var m=/^NAVCSM([01])\.([A-Za-z0-9+\/=]+)$/.exec(code);
  if(!m)return Promise.reject(new Error('format'));var raw=bkUnB64(m[2]);
  var p=m[1]==='0'?Promise.resolve(raw):bkPipe(raw,new DecompressionStream('deflate-raw'));
  return p.then(function(b){var o=JSON.parse(new TextDecoder().decode(b));if(!o||o.v!==1||typeof o.d!=='object')throw new Error('format');return o;});}
function backupOpen(){wbOpen('<div class="wb-ph">备份和恢复进度 <span>Back up &amp; restore</span></div>'
  +'<div class="me-sub" style="margin:0 0 10px">学习进度只存在这个浏览器里。换手机、清理浏览器之前，先备份一下。<span class="en-auto"> Progress is saved only in this browser. Back it up before you change phones or clear your browser.</span></div>'
  +'<button type="button" class="pbtn" onclick="backupSave()">下载备份文件 Download backup file</button>'
  +'<button type="button" class="sbtn" onclick="backupCopy()">复制备份码 Copy backup code</button>'
  +'<div class="wb-ph" style="margin-top:18px">恢复 <span>Restore</span></div>'
  +'<textarea id="bk-code" rows="3" style="width:100%;border:1px solid #F2DBC6;border-radius:10px;padding:10px;font:12px/1.4 ui-monospace,Menlo,monospace" placeholder="把备份码粘贴到这里 Paste a backup code here" aria-label="Backup code"></textarea>'
  +'<button type="button" class="sbtn" onclick="backupRestore(document.getElementById(\'bk-code\').value)">用备份码恢复 Restore from code</button>'
  +'<label class="sbtn" style="display:block;text-align:center">选择备份文件 Choose backup file<input type="file" accept=".txt,text/plain" hidden onchange="backupFile(this)"></label>');}
function backupSave(){bkEncode().then(function(c){dl('navcsm-backup-'+ymd(new Date())+'.txt',c,'text/plain');toast('备份文件已下载','Backup file downloaded');}).catch(function(){toast('备份失败','Backup failed');});}
function backupCopy(){bkEncode().then(function(c){var ta=document.getElementById('bk-code');if(ta)ta.value=c;
  return (navigator.clipboard?navigator.clipboard.writeText(c):Promise.reject()).then(function(){toast('备份码已复制，存到备忘录里','Code copied: keep it in your notes');},function(){if(ta){ta.focus();ta.select();}toast('请手动复制下面的备份码','Please copy the code below');});});}
function backupFile(inp){var f=inp.files&&inp.files[0];if(!f)return;f.text().then(backupRestore);}
function backupRestore(code){bkDecode(code).then(function(o){
    if(!confirm('用这份备份替换现在的进度吗？\nReplace the current progress with this backup?'))return;
    Object.keys(localStorage).filter(function(k){return k.indexOf('navcsm-')===0;}).forEach(function(k){localStorage.removeItem(k);});
    Object.keys(o.d).forEach(function(k){if(k.indexOf('navcsm-')===0&&typeof o.d[k]==='string')localStorage.setItem(k,o.d[k]);});
    location.reload();
  }).catch(function(){toast('备份码不对，请检查','That backup code is not valid');});}
// Ask the browser not to clear our data under storage pressure (Safari/Chrome may grant this for installed apps).
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persisted().then(function(p){if(!p)navigator.storage.persist();});}catch(e){}

// ── TEACHER MODE: open the page with ?teacher=1 ───────────────
var TEACHER=/[?&#]teacher/.test(location.search+location.hash);

var levels=[
  {id:1,icon:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:#395C61" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"></path><circle cx="12" cy="12" r="3"></circle></svg>',name:'Lesson 2 — 理解 Understand',desc:'看懂铁蛋的视频：理解题 + 视频结构 <span class="en-auto">Understand Tyler\'s video: questions + video structure</span>',bg:'#F5EDE6'},
  {id:2,icon:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:#8B5221" aria-hidden="true"><path d="M12 20h9"></path><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"></path></svg>',name:'Lesson 3 — 发帖 Post',desc:'发一条自己的挑战类视频笔记，发到班级墙 <span class="en-auto">Post your own challenge video note and share it</span>',bg:'#F8ECE1'},
  {id:3,icon:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:#436139" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z"></path></svg>',name:'Lesson 4 — 评论 Comment',desc:'弹幕、评论、回复，再给同学的帖子写评论 <span class="en-auto">Danmu, comments, replies + comment on classmates\' posts</span>',bg:'#E5EEE2'},
];

// ── QUIZ DATA ─────────────────────────────────────────────────
var Qs=[
  {tag:'Q1 · 时间和地点',cn:'这条视频发生在哪里？什么时候？',en:'Where and when does this video take place?',
   opts:[{cn:'A. 在中国，Tyler刚来中国不久',en:'In China, shortly after Tyler first arrived'},
         {cn:'B. 在Tyler家里，他在街上接受路人采访那天',en:'At Tyler\'s home, on the day he was interviewed by strangers on the street'},
         {cn:'C. 在Tyler的家里，他决定试一试粉丝的说法、开始改造（染发、换造型）那天',en:'At Tyler\u0027s home, on the day he decided to try what the fans said and started his makeover (dyeing his hair, changing his look)',correct:true},
         {cn:'D. 在录音棚，Tyler录制中文歌曲的那天',en:'In a recording studio, on the day Tyler recorded a Chinese song'}],
   fb:{ok:'Right — the video starts at Tyler\'s home, where he decides to try out what fans said and begins dyeing his hair, drawing his eyebrows and putting in contacts. Place: his home; time: the day he starts the disguise.',no:'The video starts at Tyler\'s home — this is where he decides to give it a try and begins dyeing his hair, drawing his eyebrows, and putting in contacts.',en_ok:'正确——视频发生在Tyler在中国的家里，他在家决定试一试粉丝的说法，开始染发、画眉、戴美瞳。地点：家中；时间：决定开始变装那天。',en_no:'视频从家中开始——Tyler在家里决定试一试粉丝的说法，开始染发、画眉、戴美瞳。地点在国内，时间是变装当天。'}},
  {tag:'Q2 · 铁蛋做了什么，为什么',cn:'Tyler在这条视频里做了什么？他为什么这样做？',en:'What did Tyler do in this video? Why did he do it?',
   opts:[{cn:'A. 他教中文词汇',en:'He teaches Chinese vocabulary'},
         {cn:'B. 他染了黑头发，测试其他人能不能认出他是外国人',en:'He dyed his hair black to test whether other people could recognize that he is a foreigner',correct:true},
         {cn:'C. 他做了一道中国菜',en:'He cooked a Chinese dish'},
         {cn:'D. 他采访了路人',en:'He interviewed people on the street'}],
   fb:{ok:'Right — fans suggested he try to look Chinese since he already sounds Chinese, so he took on the experiment.',no:'Tyler dyed his hair black because fans said: if you sound Chinese, why not look Chinese too?',en_ok:'正确——粉丝对他说：既然声音这么像中国人，为什么不试试外形也像？所以他开始做这个实验。',en_no:'Tyler染黑头发是因为粉丝说——你说话这么像中国人，为什么不试试外形也像？'}},
  {tag:'Q3 · 铁蛋是谁，在跟谁说话',cn:'Tyler是谁？他在对谁说话？',en:'Who is Tyler? Who is he talking to?',
   opts:[{cn:'A. 他是一个在中国生活了17年的美国人，在对中国小红书用户说话',en:'He is an American who has lived in China for 17 years, talking to Chinese Xiaohongshu users',correct:true},
         {cn:'B. 他是中国人，在对外国粉丝说话',en:'He is Chinese, talking to foreign fans'},
         {cn:'C. 他是一个语言老师，在对他的学生说话',en:'He is a language teacher, talking to his students'},
         {cn:'D. 他是一个演员，在表演一个角色',en:'He is an actor, playing a role'}],
   fb:{ok:'Right — Tyler is a foreigner who has lived in China for 17 years and makes videos for Chinese viewers. A foreigner living like a Chinese person is what makes his videos so appealing.',no:'Tyler is American, has lived in China for many years, and his audience is mainly Xiaohongshu users. A foreigner living like a Chinese person is what makes his videos special.',en_ok:'正确——Tyler是在中国生活17年的外国人，专门给中国观众做视频。一个外国人却像中国人一样生活，这是他的视频最吸引人的地方。',en_no:'Tyler是美国人，在中国生活多年，观众主要是小红书用户。一个外国人却像中国人一样生活，这是他的视频最特别的地方。'}},
  {tag:'Q4 · 家人的反应',cn:'Tyler染完头发去见自己的女儿、儿子和丈母娘。他为什么选择见家人，而不是街上不认识的人？',en:'After dyeing his hair, Tyler went to see his daughter, son and mother-in-law. Why did he choose to see his family instead of strangers on the street?',
   opts:[{cn:'A. 因为家人更容易被骗，实验更容易成功',en:'Because family members are easier to fool, so the experiment is more likely to succeed'},
         {cn:'B. 因为丈母娘要求他染头发，所以要给她看结果',en:'Because his mother-in-law asked him to dye his hair, so he wanted to show her the result'},
         {cn:'C. 因为家人最了解他的真实样子，如果连他们都认不出来，说明变化很大',en:'Because his family knows best what he really looks like; if even they can\u0027t recognize him, the change is big',correct:true},
         {cn:'D. 因为他不想让陌生人知道他是外国人',en:'Because he didn\'t want strangers to know he was a foreigner'}],
   fb:{ok:'Right — his family know what he really looks like. If even they didn\'t recognise him, he really does look very different.',no:'Family know Tyler best, so their reaction is the truest test. If even they don\'t recognise him, the makeover really worked.',en_ok:'正确——家人最了解他的真实样子，连家人都没认出来，说明他这次真的变得很像。',en_no:'家人最熟悉Tyler，所以他们的反应是最真实的测试。连家人都没认出他，说明造型改变真的很成功。'}},
  {tag:'Q5 · 观众在聊什么',cn:'网友在评论区主要聊什么？',en:'What do users mainly talk about in the comment section?',
   opts:[{cn:'A. 改造以后他像谁：马斯克、巴斯光年、费翔……',en:'Who he looks like after the makeover: Musk, Buzz Lightyear, Fei Xiang…',correct:true},
         {cn:'B. 他的中文语法对不对',en:'Whether his Chinese grammar is correct'},
         {cn:'C. 最后的花字「伪装失败」',en:'The final on-screen text “伪装失败”'},
         {cn:'D. 他应该染什么颜色的头发',en:'What colour he should dye his hair'}],
   fb:{ok:'Right — most comments are about who he looks like now.',no:'Most comments are about who he looks like after the makeover. Nobody talks about the final caption.',en_ok:'对！大部分评论都在说他现在像谁。',en_no:'大部分评论都在说他改造以后像谁，最后的字幕反而没人评论。'}},
];

// ── STAGING DATA ──────────────────────────────────────────────
var stageData=[
  {id:'greet',label:'打招呼',label_en:'Greeting',
   desc:'视频一开头：「大家好，我是在中国待了17年的老内铁蛋。」',
   desc_en:'At the very start: “Hi everyone, I\u0027m Laonei Tiedan, who has stayed in China for 17 years.”'},
  {id:'premise',label:'动机',label_en:'Motivation',
   desc:'他念观众的留言：「你们留言都说我中文太溜了，说话跟本地大爷大妈似的。」「不看我这一头黄毛，根本听不出来我是个老外。」',
   desc_en:'He quotes viewers: “You all said my Chinese is so fluent, I talk like the local old folks.” “If you don\u0027t look at my blond hair, you can\u0027t tell I\u0027m a foreigner.”'},
  {id:'setup',label:'挑战设定',label_en:'Challenge set-up',
   desc:'「行，今天我就把这黄毛整黑，看看你们到底骗没骗我。」「小助手上线！」',
   desc_en:'“OK, today I\u0027ll dye this blond hair black and see whether you were fooling me.” “Assistant online!”'},
  {id:'make',label:'准备',label_en:'Preparation',
   desc:'老婆帮他染头发、画眉毛、戴美瞳。一边改一边评价：「挺帅的」「有立体感」。',
   desc_en:'His wife dyes his hair and eyebrows and puts in dark contacts. They comment: “pretty handsome”, “so defined”.'},
  {id:'test',label:'挑战过程',label_en:'Challenge process',tag:'可重复<span class="en-x"> can repeat</span>',
   desc:'他出门去见孩子：「这小小小姑娘真好看呐！」再像陌生人一样问丈母娘：「大婶，那个8路车站在哪你知道吗？」',
   desc_en:'He goes out to meet his children: “What a pretty little girl!” Then he asks his mother-in-law like a stranger: “Auntie, do you know where the No. 8 bus stop is?”'},
  {id:'result',label:'结果',label_en:'Result',tag:'可重复<span class="en-x"> can repeat</span>',
   desc:'女儿马上喊「爸爸！」；丈母娘一看就笑，儿子说「这脸型就是太白了」。最后花字：「伪装失败」。',
   desc_en:'His daughter calls “Daddy!” at once; his mother-in-law bursts out laughing, and his son says “The face is just too white.” Then the caption: “伪装失败” (Disguise failed).'}
];

// ── DANMU DATA (3 rounds) ─────────────────────────────────────
// Each item: txt=Chinese comment, en=English gloss, type=target category or 'other'
var dmRounds=[
  {
    task:'第一轮：找出评价铁蛋<strong>语言能力</strong>的评论——提到他说话方式、口音或普通话水平的。选 3 条。',
    task_en:'Round 1: Find comments about Tyler\'s Chinese language ability — how he speaks, his accent, or his Mandarin. Pick 3.',
    target:'language',
    insight:'夸中文时，可以说他像本地人：「跟本地大爷大妈似的」「一听就是大连」。',
    insight_en:'To praise his Chinese, say he sounds local: “like the local old folks”, “you can tell it\u0027s Dalian”.',
    items:[
      {txt:'这普通话太可以了',en:'His Mandarin is seriously impressive',type:'language',col:'#E8F0E6',tc:'#224018'},
      {txt:'大连话太6了',en:'His Dalian accent is so good!',type:'language',col:'#F9F5F2',tc:'#467177'},
      {txt:'这普通话海蛎子味的',en:'His Mandarin has a strong Dalian seaside accent',type:'language',col:'#F7F0EA',tc:'#325156'},
      {txt:'10年老外都到17年了',en:'He used to say "10 years in China", now it\'s 17 — time flies!',type:'other',col:'#E8F0E6',tc:'#224018'},
      {txt:'中文说得也太溜了吧',en:'His Chinese is just too fluent',type:'language',col:'#F9F5F2',tc:'#467177'},
      {txt:'变成马斯克了哥',en:'He turned into Musk, bro',type:'other',col:'#F8ECE1',tc:'#6E5A4B'},
      {txt:'黑色显得更高级了铁蛋儿',en:'The black hair looks more sophisticated, Tyler!',type:'other',col:'#F7E9DD',tc:'#553214'},
      {txt:'他们这一家子太快乐了',en:'This whole family is just so full of joy',type:'other',col:'#F7E9DD',tc:'#553214'},
      {txt:'左眉没画好',en:'The left eyebrow isn\'t drawn quite right',type:'other',col:'#F8F3EF',tc:'#823C20'},
      {txt:'好可爱的老公',en:'What a cute husband',type:'other',col:'#E8F0E6',tc:'#224018'},
      {txt:'哈哈，太有创意了',en:'Haha, so creative!',type:'other',col:'#F8ECE1',tc:'#6E5A4B'},
      {txt:'别说还真挺帅的',en:'I hate to admit it, but he actually looks quite handsome',type:'other',col:'#F7F0EA',tc:'#325156'},
      {txt:'黑头发一下都年轻了',en:'The black hair makes him look so much younger',type:'other',col:'#E8F0E6',tc:'#224018'},
      {txt:'铁蛋你可逗死我了',en:'Tyler you\'re killing me haha',type:'other',col:'#F8F3EF',tc:'#823C20'},
    ]
  },
  {
    task:'第二轮：找出评价铁蛋<strong>外貌造型</strong>的评论——提到他的头发、眼睛、样子或整体改变效果的。选 3 条。',
    task_en:'Round 2: Find comments about Tyler\'s appearance — his hair, eyes, face, or overall look after the transformation. Pick 3.',
    target:'appearance',
    insight:'说外貌可以很直接，夸（「真挺帅的」）或挑小毛病（「左眉没画好」）都可以。',
    insight_en:'Comments on looks can be direct: praise (“really handsome”) or a small flaw (“the left eyebrow is off”) are both fine.',
    items:[
      {txt:'别说还真挺帅的',en:'I hate to admit it, but he actually looks quite handsome',type:'appearance',col:'#F7F0EA',tc:'#325156'},
      {txt:'黑头发一下都年轻了',en:'The black hair makes him look so much younger',type:'appearance',col:'#E8F0E6',tc:'#224018'},
      {txt:'左眉没画好',en:'The left eyebrow isn\'t drawn quite right',type:'appearance',col:'#F8F3EF',tc:'#823C20'},
      {txt:'还是像老外，头发改变也没用',en:'Still looks foreign — changing the hair doesn\'t help',type:'appearance',col:'#F8F3EF',tc:'#823C20'},
      {txt:'但是你的样子一看就知道是老外呦',en:'But one look at your face and you can still tell you\'re a foreigner',type:'appearance',col:'#F8ECE1',tc:'#6E5A4B'},
      {txt:'能看出眼睛还是有点蓝',en:'You can still see his eyes are a bit blue',type:'appearance',col:'#F8ECE1',tc:'#6E5A4B'},
      {txt:'这一打扮年轻了好几岁',en:'This look takes years off him',type:'appearance',col:'#E8F0E6',tc:'#224018'},
      {txt:'黑色显得更高级了铁蛋儿',en:'The black hair looks more sophisticated, Tyler!',type:'appearance',col:'#F7E9DD',tc:'#553214'},
      {txt:'变成马斯克了哥',en:'He turned into Musk, bro',type:'appearance',col:'#F8ECE1',tc:'#6E5A4B'},
      {txt:'你下次可以把肤色调黄一点',en:'Next time, try making your skin tone a bit more yellow',type:'appearance',col:'#F8F3EF',tc:'#823C20'},
      {txt:'今天这个改完也很好看',en:'This new look today is really nice too',type:'appearance',col:'#E8F0E6',tc:'#224018'},
      {txt:'这普通话太可以了',en:'His Mandarin is seriously impressive',type:'other',col:'#E8F0E6',tc:'#224018'},
      {txt:'铁蛋你可逗死我了',en:'Tyler you\'re killing me haha',type:'other',col:'#F7E9DD',tc:'#553214'},
      {txt:'他们这一家子太快乐了',en:'This whole family is just so full of joy',type:'other',col:'#F7E9DD',tc:'#553214'},
      {txt:'大连话太6了',en:'His Dalian accent is so good!',type:'other',col:'#F9F5F2',tc:'#467177'},
      {txt:'中文说得也太溜了吧',en:'His Chinese is just too fluent',type:'other',col:'#F9F5F2',tc:'#467177'},
      {txt:'10年老外都到17年了',en:'He used to say "10 years in China", now it\'s 17 — time flies!',type:'other',col:'#E8F0E6',tc:'#224018'},
      {txt:'哈哈，太有创意了',en:'Haha, so creative!',type:'other',col:'#F8ECE1',tc:'#6E5A4B'},
      {txt:'孩子们好可爱，家庭真幸福',en:'The kids are so cute — what a happy family',type:'other',col:'#E8F0E6',tc:'#224018'},
    ]
  },
  {
    task:'第三轮：找出评价铁蛋<strong>家庭氛围</strong>的评论——提到他和家人的关系、或者视频里温暖幸福感的。选 3 条。',
    task_en:'Round 3: Find comments about Tyler\'s family atmosphere — his relationship with family, or the warm feeling of the video. Pick 3.',
    target:'family',
    insight:'也可以评论家人：「一家人好幸福」。',
    insight_en:'You can also comment on the family: “Such a happy family.”',
    items:[
      {txt:'他们这一家子太快乐了',en:'This whole family is just so full of joy',type:'family',col:'#F7E9DD',tc:'#553214'},
      {txt:'好可爱的老公，好幸福的妻子',en:'Such a cute husband, what a lucky wife',type:'family',col:'#E8F0E6',tc:'#224018'},
      {txt:'铁蛋你可逗死我了',en:'Tyler you\'re killing me haha',type:'other',col:'#F9F5F2',tc:'#467177'},
      {txt:'这家人好可爱啊',en:'This family is just adorable',type:'family',col:'#F7E9DD',tc:'#553214'},
      {txt:'孩子们好可爱，家庭真幸福',en:'The kids are so cute — what a happy family',type:'family',col:'#E8F0E6',tc:'#224018'},
      {txt:'大连话太6了',en:'His Dalian accent is so good!',type:'other',col:'#F9F5F2',tc:'#467177'},
      {txt:'别说还真挺帅的',en:'I hate to admit it, but he actually looks quite handsome',type:'other',col:'#F7F0EA',tc:'#325156'},
      {txt:'这普通话太可以了',en:'His Mandarin is seriously impressive',type:'other',col:'#E8F0E6',tc:'#224018'},
      {txt:'还是像老外，头发改变也没用',en:'Still looks foreign — changing the hair doesn\'t help',type:'other',col:'#F8F3EF',tc:'#823C20'},
      {txt:'左眉没画好',en:'The left eyebrow isn\'t drawn quite right',type:'other',col:'#F8F3EF',tc:'#823C20'},
      {txt:'黑头发一下都年轻了',en:'The black hair makes him look so much younger',type:'other',col:'#E8F0E6',tc:'#224018'},
      {txt:'10年老外都到17年了',en:'He used to say "10 years", now it\'s 17!',type:'other',col:'#E8F0E6',tc:'#224018'},
    ]
  },
];

var DM_ABOUT={"这普通话太可以了": {"cn": "夸他的普通话很好，是在评价语言能力", "en": "praises his Mandarin — it is about his language ability"}, "大连话太6了": {"cn": "夸他的大连话说得好，是在评价语言（方言）能力", "en": "praises his Dalian dialect — it is about his language ability"}, "这普通话海蛎子味的": {"cn": "说他的普通话带大连口音（“海蛎子味”），是在评价语言", "en": "says his Mandarin has a coastal Dalian accent — it is about his language"}, "中文说得也太溜了吧": {"cn": "夸他中文说得流利，是在评价语言能力", "en": "says his Chinese is really fluent — it is about his language ability"}, "10年老外都到17年了": {"cn": "说的是铁蛋在中国生活了多久（以前叫“10年老外”，现在已经17年了），是在说时间过得真快", "en": "is about how long Tyler has lived in China (he used to be “the 10-year foreigner”, now it is 17 years) — it comments on how time flies"}, "变成马斯克了哥": {"cn": "说铁蛋的新造型像马斯克，是在评价他的外貌", "en": "compares Tyler\u0027s new look to Elon Musk — it is about his appearance"}, "黑色显得更高级了铁蛋儿": {"cn": "说黑头发让他看起来更高级，是在评价发色和造型", "en": "says the black hair makes him look classier — it is about his hair and look"}, "左眉没画好": {"cn": "指出左边眉毛没画好，是在评价化妆造型的细节", "en": "points out the left eyebrow isn\u0027t drawn well — it is about a detail of his makeover"}, "别说还真挺帅的": {"cn": "夸他变装后挺帅，是在评价外貌", "en": "says he actually looks handsome — it is about his appearance"}, "黑头发一下都年轻了": {"cn": "说黑头发让他显得年轻，是在评价外貌", "en": "says the black hair makes him look younger — it is about his appearance"}, "还是像老外，头发改变也没用": {"cn": "认为他换了发色还是像外国人，是在评价外貌", "en": "says he still looks foreign despite the new hair — it is about his appearance"}, "但是你的样子一看就知道是老外呦": {"cn": "说他的长相一看就是外国人，是在评价外貌", "en": "says his face still gives him away as a foreigner — it is about his appearance"}, "能看出眼睛还是有点蓝": {"cn": "注意到他的眼睛还是有点蓝，是在评价外貌细节", "en": "notices his eyes are still a bit blue — it is about an appearance detail"}, "这一打扮年轻了好几岁": {"cn": "说这个造型让他年轻了好几岁，是在评价外貌", "en": "says the look takes years off him — it is about his appearance"}, "你下次可以把肤色调黄一点": {"cn": "建议他下次把肤色也调一调，是在评论外貌造型", "en": "suggests adjusting his skin tone next time — it is about his makeover"}, "今天这个改完也很好看": {"cn": "夸改完的造型好看，是在评价外貌", "en": "says the new look is nice — it is about his appearance"}, "他们这一家子太快乐了": {"cn": "说这一家人很快乐，是在评价家庭氛围", "en": "says the whole family is so happy — it is about the family atmosphere"}, "好可爱的老公": {"cn": "夸铁蛋是个可爱的老公，说的是他在家庭里的角色", "en": "calls Tyler a cute husband — it is about his role in the family"}, "好可爱的老公，好幸福的妻子": {"cn": "夸老公可爱、妻子幸福，是在评价夫妻关系和家庭", "en": "praises the cute husband and happy wife — it is about the couple and the family"}, "这家人好可爱啊": {"cn": "夸这家人可爱，是在评价家庭", "en": "says the family is adorable — it is about the family"}, "孩子们好可爱，家庭真幸福": {"cn": "夸孩子可爱、家庭幸福，是在评价家庭氛围", "en": "praises the kids and the happy family — it is about the family atmosphere"}, "哈哈，太有创意了": {"cn": "夸视频的点子有创意，是在评价视频", "en": "praises the video\u0027s creative idea — it is about the video itself"}, "铁蛋你可逗死我了": {"cn": "说铁蛋太搞笑了，是对他本人和视频好笑的反应", "en": "says Tyler is hilarious — it is a reaction to him and the video being funny"}};
var DM_CAT={"这普通话太可以了": "language", "大连话太6了": "language", "这普通话海蛎子味的": "language", "中文说得也太溜了吧": "language", "10年老外都到17年了": "time", "变成马斯克了哥": "appearance", "黑色显得更高级了铁蛋儿": "appearance", "左眉没画好": "appearance", "别说还真挺帅的": "appearance", "黑头发一下都年轻了": "appearance", "还是像老外，头发改变也没用": "appearance", "但是你的样子一看就知道是老外呦": "appearance", "能看出眼睛还是有点蓝": "appearance", "这一打扮年轻了好几岁": "appearance", "你下次可以把肤色调黄一点": "appearance", "今天这个改完也很好看": "appearance", "他们这一家子太快乐了": "family", "好可爱的老公": "family", "好可爱的老公，好幸福的妻子": "family", "这家人好可爱啊": "family", "孩子们好可爱，家庭真幸福": "family", "哈哈，太有创意了": "creative", "铁蛋你可逗死我了": "funny"};
var DM_CAT_CN={language:'语言',appearance:'外貌',family:'家庭',time:'在中国的时间',creative:'视频创意',funny:'搞笑'};
var DM_CAT_EN={language:'his Chinese',appearance:'his looks',family:'his family',time:'his time in China',creative:'the video idea',funny:'a joke'};
function dmPop(scr,el,ok,txt,en){
  var sr=scr.getBoundingClientRect(),er=el.getBoundingClientRect();
  var p=document.createElement('span');p.className='dm-pop '+(ok?'dm-pop-ok':'dm-pop-no');p.textContent=txt;if(en){var e=document.createElement('span');e.className='dm-pop-en';e.textContent=en;p.appendChild(e);}
  p.style.left=Math.max(4,Math.min(sr.width-190,er.left-sr.left+er.width/2-60))+'px';p.style.top=Math.max(2,er.top-sr.top-(en?44:28))+'px';
  scr.appendChild(p);setTimeout(function(){if(p.parentNode)p.parentNode.removeChild(p);},1700);
}
var DM_TARGET_CN={language:'语言能力',appearance:'外貌造型',family:'家庭氛围'};
var DM_TARGET_EN={language:'language ability',appearance:'appearance',family:'family atmosphere'};


// ── REAL COMMENT DATA (from the video's comment section; usernames anonymised) ──
var REAL_COMMENTS=[
  {id:'img',who:'网友A',img:true,cn:'[图片评论] 巴斯光年的图 + 染黑头发后铁蛋的截图',en:'[Picture comment] A picture of Buzz Lightyear + a screenshot of Tiedan after dyeing his hair black',likes:2244,replies:'5+',
   why:'只发两张图做对比，很好笑。',why_en:'Just two pictures side by side. Funny.'},
  {id:'young',who:'网友B',cn:'为啥染了黑头发显得更年轻了呢[表情]',en:'Why does dyeing his hair black make him look younger? [emoji]',likes:1491,replies:21,
   why:'问了一个问题，大家都来回答。',why_en:'It asks a question, so people answer.'},
  {id:'musk',who:'网友C',cn:'变成马斯克了哥 [表情包]',en:'You\u0027ve turned into Musk, bro [meme]',likes:1305,replies:18,
   why:'短、好笑，说他像谁。',why_en:'Short, funny, says who he looks like.'},
  {id:'feixiang',who:'网友D',cn:'铁蛋还是黑头发显得你高级，有点像费翔[表情]',en:'Tiedan, black hair still makes you look classy; you look a bit like Fei Xiang [emoji]',likes:834,replies:14,
   why:'叫他“铁蛋”，像朋友；还说他像谁。',why_en:'Calls him “Tiedan” like a friend, and says who he looks like.'},
  {id:'euro',who:'网友E',cn:'真变成欧洲人的感觉',en:'It really feels like he became a European',likes:200,replies:2,
   why:'没有新意，别人接不上话。',why_en:'Nothing new; nothing for others to add.'},
  {id:'cao',who:'网友F',cn:'戴隐形眼镜的时候好像听到了个“cao”，可能是听错了（无恶意）',en:'When he put in the contact lenses I seemed to hear a “cao”; maybe I misheard (no offense)',likes:8,replies:3,
   why:'只说一个尴尬的小细节，大家不感兴趣。',why_en:'Only an awkward little detail; few people care.'}
];
var REAL_THREAD=[
  {who:'网友G',cn:'下巴上缺一个漩涡[表情]',en:'Only missing a swirl on the chin [emoji]',likes:137},
  {who:'网友A（原评论者）',cn:'回复 网友G：你给安排下[表情]',en:'Reply to User G: You arrange it for him [emoji]',likes:0},
  {who:'网友H',cn:'啊对，就是他！我说怎么这么眼熟！[表情]',en:'Ah right, it\u0027s him! No wonder he looked so familiar! [emoji]',likes:15},
  {who:'网友A（原评论者）',cn:'回复 网友H：对哈[表情]',en:'Reply to User H: Right [emoji]',likes:0},
  {who:'网友I',cn:'有点像',en:'Looks a bit like',likes:0}
];
var IMG_COMMENT=['img/4c7ab1c40d.jpg','img/af5172b747.jpg'];
var REPLY_TARGETS=['young','musk','feixiang'];
function rcById(id){for(var i=0;i<REAL_COMMENTS.length;i++)if(REAL_COMMENTS[i].id===id)return REAL_COMMENTS[i];}
function fmtN(n){return typeof n==='number'?n.toLocaleString('en-US'):n;}
var HEART='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"></path></svg>';
function avatar(label,cls){var m=label.match(/[A-Z]/);var ch=label==='我'?'我':(m?m[0]:label.charAt(0));return '<span class="fav '+(cls||'')+'" aria-hidden="true">'+esc(ch)+'</span>';}

// ── WHY THE LIKES: one real comment, possible reasons (multi-select) ──
var WHY_OPTS=[
 {cn:'发布时间早，看到的人多',en:'Posted early, so many people saw it',luck:1},
 {cn:'图片直观，一看就懂',en:'The pictures are clear; you get it at a glance'},
 {cn:'对比贴切，确实很像',en:'The comparison is fitting; he really looks like him'},
 {cn:'形象熟悉：大家都认识巴斯光年',en:'Familiar image: everyone knows Buzz Lightyear'},
 {cn:'内容有趣，让人发笑',en:'The content is fun and makes people laugh'},
 {cn:'便于接话，引发回复',en:'Easy to reply to; it gets people replying'}
];
var whyPick={},whyDone=false;
function goLikes(){
  whyPick=Object.assign({},S.whyPicks||{});whyDone=!!S.likeGuess;document.getElementById('lvbadge').textContent='评论 Comment';
  document.getElementById('lk-pics').innerHTML='<img src="'+IMG_COMMENT[0]+'" alt="巴斯光年 Buzz Lightyear"><img src="'+IMG_COMMENT[1]+'" alt="铁蛋 Tyler">';
  document.getElementById('lk-hero-n').innerHTML=HEART+' 2,244';
  renderWhy();toggleWhyEn(false);document.getElementById('likes-after').style.display=whyDone?'block':'none';
  var b=document.getElementById('why-btn');b.style.display=whyDone?'none':'';b.disabled=!Object.keys(whyPick).some(function(k){return whyPick[k];});
  show('s-likes');
}
function toggleWhyEn(force){var sc=document.getElementById('s-likes');var on=force===undefined?!sc.classList.contains('full-en'):force;
  sc.classList.toggle('full-en',on);var b=document.getElementById('why-en-btn');b.textContent=on?'🌐 Hide English':'🌐 Show full English';b.setAttribute('aria-pressed',on?'true':'false');}
function renderWhy(){
  document.getElementById('why-opts').innerHTML=WHY_OPTS.map(function(o,i){
    var on=!!whyPick[i];
    return '<button type="button" class="why-opt'+(on?' on':'')+(whyDone?' done dis':'')+'" aria-pressed="'+(on?'true':'false')+'" onclick="toggleWhy('+i+')">'
      +'<span class="why-box" aria-hidden="true">'+(on?'✓':'')+'</span><span><span class="why-cn">'+o.cn+'</span><span class="why-en">'+o.en+'</span></span>'
      +(whyDone?'<span class="why-tag'+(o.luck?' luck':'')+'">'+(o.luck?'运气 luck':'可以学 learnable')+'</span>':'')+'</button>';
  }).join('');
}
function toggleWhy(i){if(whyDone)return;whyPick[i]=!whyPick[i];S.whyPicks=Object.assign({},whyPick);save();renderWhy();
  document.getElementById('why-btn').disabled=!Object.keys(whyPick).some(function(k){return whyPick[k];});}
function checkWhy(){
  whyDone=true;S.likeGuess='why';save();renderWhy();fxJudge(true);
  document.getElementById('why-btn').style.display='none';
  document.getElementById('likes-after').style.display='block';
  guideSay('happy','都有可能！写评论时，试试「可以学的」那几点。','All are possible! When writing a comment, try the points under “学得来的” (can be learned).',6000);
}

// ── COMMENT SECTION PREVIEW + REPLY ──
var replyOpen=null;
function goReply(){
  if(!S.comment){var v=document.getElementById('comment-input').value.trim();if(v)S.comment=v;}
  replyOpen=null;renderFeed();renderSubmit();show('s-reply');
}
function feedItem(c,extra){
  return '<div class="f-item">'+avatar(c.who)+'<div class="f-body"><div class="f-who">'+esc(c.who)+'</div>'
    +'<div class="f-text'+(c.img?' lk-img':'')+'" data-en="'+escAttr(c.en)+'">'+esc(c.cn)+'</div>'
    +'<div class="f-meta">'+(c.replies?'<span>'+c.replies+' 条回复</span>':'')
    +'<button type="button" class="f-reply-btn" onclick="openReply(\''+c.id+'\')">回复</button></div>'+(extra||'')+'</div>'
    +'<div class="f-like" aria-label="'+fmtN(c.likes)+' 赞">'+HEART+'<span>'+fmtN(c.likes)+'</span></div></div>';
}
function myReplyHtml(id){
  var h='';
  if(S.reply&&S.replyTo===id){
    var c=rcById(id);
    h+='<div class="f-item f-sub f-mine">'+avatar('我','fav-me')+'<div class="f-body"><div class="f-who">'+esc(S.name||'你')+' <span class="f-tag">刚刚 · 你的回复 Your reply</span></div>'
      +'<div class="f-text">回复 <span class="f-at">'+esc(c.who)+'</span>：'+esc(S.reply)+'</div><div class="f-meta"><span>刚刚</span></div>';
    var warns=(S.replyResult||[]).filter(function(r){return r.lv==='warn'||r.lv==='tip';});
    if(warns.length)h+=warns.map(function(r){return '<div class="lc-item lc-'+r.lv+'" style="margin-top:8px"><span class="lc-mark" aria-hidden="true">'+LV_MARK[r.lv]+'</span><div class="lc-body" data-en="'+escAttr(r.en)+'">'+esc(r.cn)+'</div></div>';}).join('');
    else h+='<div class="lc-item lc-ok" style="margin-top:8px"><span class="lc-mark" aria-hidden="true">✓</span><div class="lc-body" data-en="Language check passed.">语言检查通过。</div></div>';
    h+='</div></div>';
  }
  if(replyOpen===id){
    h+='<div class="reply-box"><label class="f-who" for="reply-input">回复 '+esc(rcById(id).who)+'</label>'
      +'<textarea class="comment-area" id="reply-input" style="min-height:64px;margin:6px 0 8px" placeholder="写一句回复…">'+(S.replyTo===id&&S.reply?esc(S.reply):'')+'</textarea>'
      +'<div class="emoji-bar" style="margin-bottom:8px">'+emojiBarHtml('reply-input')+'</div>'
      +'<div class="err" id="reply-err">请先写一句回复。 Write a reply first.</div>'
      +'<button type="button" class="pbtn" style="min-height:44px;padding:10px" onclick="postReply(\''+id+'\')">发布 Post</button></div>';
  }
  return h;
}
function renderFeed(){
  var h='<div class="feed-h">共 1,263 条评论</div>';
  if(S.comment||S.commentImg){
    h+='<div class="f-item f-mine">'+avatar('我','fav-me')+'<div class="f-body"><div class="f-who">'+esc(S.name||'你')+' <span class="f-tag">刚刚 · 你的评论 Your comment</span></div>'
      +(S.comment?'<div class="f-text">'+esc(S.comment)+'</div>':'')+(S.commentImg?'<img class="f-img" src="'+S.commentImg+'" alt="你的评论图片">':'')+'<div class="f-meta"><span>刚刚</span></div></div><div class="f-like">'+HEART+'<span>0</span></div></div>';
  } else {
    h+='<div class="f-empty">你还没有写评论。 You have not written a comment yet.</div>';
  }
  REPLY_TARGETS.forEach(function(id){h+=feedItem(rcById(id),myReplyHtml(id));});
  document.getElementById('feed').innerHTML=h;
}
function openReply(id){
  replyOpen=(replyOpen===id)?null:id;renderFeed();
  var t=document.getElementById('reply-input');if(t)t.focus();
}
function postReply(id){
  var v=document.getElementById('reply-input').value.trim();
  if(!v){document.getElementById('reply-err').classList.add('on');return;}
  S.reply=v;S.replyTo=id;S.replyResult=langCheck(v,{minHan:2});save();
  replyOpen=null;renderFeed();renderSubmit();
  var nWarn=S.replyResult.filter(function(r){return r.lv==='warn';}).length;
  if(nWarn)guideSay('think','回复发出去了！语言检查有 '+nWarn+' 个地方可以改，点「回复」可以重新写。','Reply posted! The language check found '+nWarn+' thing(s) to fix — tap “Reply” to rewrite it.',7000);
  else guideSay('happy','回复发出去了！你是在接对方的话吗？','Your reply is sent! Are you picking up on what they said?',7000);
}


// ── LEVEL 2: POSTER ──────────────────────────────────────────
// Link to the class Padlet wall (or open the site with ?padlet=<link>)
var PADLET_URL='https://padlet.com/jiahangwuphd/anecdote-genre-posts-s0243s6kxpr9vb0k1o5a';
(function(){var m=location.search.match(/[?&]padlet=([^&]+)/);if(m){try{PADLET_URL=decodeURIComponent(m[1]);}catch(e){}}})();
var TAG_SUGG=['#我的中国故事','#留学生日常','#学中文','#外国人在中国','#第一次'];
var ANAT=[
 {k:'标题 Title',c:'#1F1A17',cn:'「我的新形象有没有很惊艳」——用一个问题当标题，观众忍不住想回答“惊艳”还是“不惊艳”。',en:'「我的新形象有没有很惊艳」: using a question as the title, viewers can\u0027t help wanting to answer “stunning” or “not stunning”.'},
 {k:'封面 Cover',c:'#974221',cn:'封面也在说话：有网友只看了封面就评论「还以为马斯克在小红书开号了」。',en:'The cover also speaks: one user only saw the cover and commented “I thought Musk had opened a Xiaohongshu account”.'},
 {k:'① 打招呼 Greeting',c:'#776151',cn:'「大家好，我是在中国待了17年的老内铁蛋」',en:'“Hi everyone, I\u0027m Laonei Tiedan, who has stayed in China for 17 years”'},
 {k:'② 动机 Motivation',c:'#436139',cn:'用观众的留言开头：「你们留言都说……」',en:'Start with the viewers\u0027 comments: “You all said in the comments…”'},
 {k:'③ 挑战设定 Challenge set-up',c:'#8B5221',cn:'「今天我就……，看看……」「小助手上线」',en:'“Today I\u0027ll…, and see…”, “The little assistant is online”'},
 {k:'④ 准备 Preparation',c:'#B0512C',cn:'一边改一边评价：「挺帅的」「有立体感」',en:'Comment while making the change: “pretty handsome”, “has a three-dimensional look”'},
 {k:'⑤ 挑战过程 Challenge process',c:'#395C61',cn:'问别人：「看起来像……吗？」（试了两次）（可以重复）',en:'Ask others: “Do I look like…?” (tried twice) (can repeat)'},
 {k:'⑥ 结果 Result',c:'#81535E',cn:'只用一行花字：「伪装失败」',en:'Only one line of on-screen text: “伪装失败”'},
 {k:'互动 Interaction',c:'#395C61',cn:'评论区有一千多条评论，大部分是网友之间在聊：他像谁？口音是哪儿的？',en:'The comment section has over a thousand comments; most are users chatting with each other: who does he look like? Where is his accent from?'},
 {k:'话题标签 Hashtags',c:'#615043',cn:'视频笔记常常在结尾加 2–3 个话题标签，让更多人搜到，比如 #我的中国故事。',en:'Video notes often add 2–3 hashtags at the end so more people can find them, e.g. #我的中国故事.'}
];
function renderPostMenu(){
  var h=taskItem(1,'认识一条视频笔记','Anatomy of a video note','看铁蛋的视频笔记由哪几部分组成',S.postIntroSeen?'已看':'未开始',!!S.postIntroSeen,"tJump('postintro')")
   +taskItem(2,'做视频笔记并发到班级墙','Make &amp; share my video note','发一条视频笔记，用挑战类结构写',S.postDone?'已发布':(S.post&&S.post.title?'写了一半':'未开始'),!!S.postDone,"tJump('post')");
  document.getElementById('post-tasks').innerHTML=h;
}
function goPostIntro(){
  S.postIntroSeen=true;save();
  document.getElementById('lvbadge').textContent='发帖 Post';
  var row=function(a){return '<div class="anat-row" style="border-left-color:'+a.c+'"><div class="anat-k" style="color:'+a.c+'">'+a.k+'</div><div class="anat-v" data-en="'+escAttr(a.en)+'">'+esc(a.cn)+'</div></div>';};
  document.getElementById('anat0').innerHTML=ANAT.slice(0,2).map(row).join('');
  document.getElementById('anat1').innerHTML=ANAT.slice(2,7).map(row).join('');
  document.getElementById('anat2').innerHTML=ANAT.slice(7).map(row).join('');
  show('s-postintro');
}
function postDefaults(){if(!S.post)S.post={fmt:'video',ctext:'',title:'',greet:'',hook:'',setup:'',make:'',test:'',result:'',q:'',tags:'',cover:''};return S.post;}
function goPost(){
  var P=postDefaults();
  document.getElementById('lvbadge').textContent='发帖 Post';
  ['title','greet','hook','setup','make','test','result','q','tags','ctext'].forEach(function(k){var e=document.getElementById('pf-'+k);if(!e)return;document.getElementById('pf-'+k).value=P[k]||'';});
  document.getElementById('emoji-bar-post').innerHTML=emojiBarHtml('post');
  document.getElementById('tag-sugg').innerHTML=TAG_SUGG.map(function(t){return '<button type="button" class="tag-chip" onclick="addTag(\''+t+'\')">'+t+'</button>';}).join('');
  setPostFmt(P.fmt,true);postInput(true);MyWork.plan();
  document.getElementById('post-result').style.display='none';
  show('s-post');
}
var postFocus='pf-make';
document.addEventListener('focusin',function(e){if(e.target&&/^pf-(hook|setup|make|test|result|title|q)$/.test(e.target.id))postFocus=e.target.id;});
function insertPostEmoji(e){insertEmoji(postFocus,e);postInput();}
function addTag(t){var el=document.getElementById('pf-tags');if(el.value.indexOf(t)>=0)return;el.value=(el.value.trim()+' '+t).trim();postInput();}
function setPostFmt(f,quiet){
  var P=postDefaults();P.fmt='video';if(!quiet)save();
  document.getElementById('fmt-hint').innerHTML='<div class="rich-tip" data-en="Post a video note: under 1 minute, with Chinese subtitles; you don&#x27;t have to show your face. Upload the video on the class wall. Below, write the title and subtitle script by stage.">发一条视频笔记：1 分钟以内，配中文字幕，可以不露脸。视频在班级墙上传。下面按阶段写标题和字幕稿。</div>';
  document.getElementById('pf-cover-wrap').innerHTML='';
}
function pickCover(input){
  var f=input.files&&input.files[0];if(!f)return;var rd=new FileReader();
  rd.onload=function(){var img=new Image();img.onload=function(){var M=800,k=Math.min(1,M/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);postDefaults().cover=c.toDataURL('image/jpeg',0.82);save();renderCover();};img.src=rd.result;};
  rd.readAsDataURL(f);input.value='';
}
function removeCover(){postDefaults().cover='';save();renderCover();}
function renderCover(){var el=document.getElementById('pf-cover-prev');if(!el)return;var c=postDefaults().cover;el.innerHTML=c?'<div class="img-thumb"><img src="'+c+'" alt="封面图"><button type="button" class="img-x" aria-label="删除封面" onclick="removeCover()">×</button></div>':'';}
function postInput(quiet){
  var P=postDefaults();['title','greet','hook','setup','make','test','result','q','tags','ctext'].forEach(function(k){if(!document.getElementById('pf-'+k))return;P[k]=document.getElementById('pf-'+k).value;});
  var n=(P.title||'').length;var cc=document.getElementById('pf-title-count');
  cc.textContent=n+' / 20';cc.className='pf-count'+(n>20?' over':'');
  if(!quiet)save();
}
function postTags(t){return (t||'').match(/#[^\s#]+/g)||[];}
function postBody(P){return [P.greet,P.hook,P.setup,P.make,P.test,P.result].filter(function(x){return x&&x.trim();}).join('\n\n')+(P.q?'\n\n'+P.q:'')+(postTags(P.tags).length?'\n\n'+postTags(P.tags).join(' '):'');}
function checkPost(){
  postInput();var P=postDefaults(),out=[];
  var miss=[];if(!P.title.trim())miss.push('标题');[['greet','打招呼'],['hook','动机'],['setup','挑战设定'],['make','准备'],['test','挑战过程'],['result','结果']].forEach(function(x){if(!(P[x[0]]||'').trim())miss.push(x[1]);});if(!P.q.trim())miss.push('互动问题');
  if(miss.length)out.push({lv:'warn',cn:'还没写：'+miss.join('、')+'。',en:'Still missing: '+miss.join(', ')+'.'});
  else out.push({lv:'ok',cn:'结构完整：标题、打招呼、动机、挑战设定、准备、挑战过程、结果、互动问题都有了。',en:'Complete structure: it has the title, greeting, motivation, challenge set-up, preparation, challenge process, result and the interactive question.'});
  if(P.title.length>20)out.push({lv:'warn',cn:'标题有 '+P.title.length+' 个字，小红书标题最多 20 个字，删短一点。',en:'Your title has '+P.title.length+' characters; Xiaohongshu titles allow at most 20.'});
  var tg=postTags(P.tags);
  if(tg.length<2)out.push({lv:'tip',cn:'加 2–3 个话题标签（用 # 开头），让更多人看到你的视频笔记。',en:'Add 2–3 hashtags (starting with #) so more people see your video note.'});
  else if(tg.length>5)out.push({lv:'tip',cn:'话题标签有点多，留 2–3 个最相关的就好。',en:'There are a few too many hashtags; keeping the 2–3 most relevant is enough.'});
  else out.push({lv:'ok',cn:'话题标签：'+tg.join(' '),en:'Hashtags: '+tg.join(' ')});
  if(P.q&&!/[？?吗呢吧]/.test(P.q))out.push({lv:'tip',cn:'互动问题最好是一个真正的问句（用「？」「吗」「呢」），别人才知道要回答。',en:'The interactive question should be a real question (use “？”, “吗” or “呢”), so others know to answer.'});
  var text=[P.title,P.greet,P.hook,P.setup,P.make,P.test,P.result,P.q].join('\n');
  langCheck(text,{minHan:30,noun:'视频笔记'}).forEach(function(r){if(!/长度合适|用中文写作/.test(r.cn))out.push(r);});
  P.checked=out;MyWork.check(!miss.length);save();
  document.getElementById('post-check').innerHTML=out.map(function(r){return '<div class="lc-item lc-'+r.lv+'"><span class="lc-mark" aria-hidden="true">'+LV_MARK[r.lv]+'</span><div class="lc-body" data-en="'+escAttr(r.en)+'">'+esc(r.cn)+'</div></div>';}).join('');
  renderNotePreview();renderPublish();
  document.getElementById('post-result').style.display='block';
  document.getElementById('post-check-btn').textContent='修改后重新检查 Check again →';
  var nWarn=out.filter(function(r){return r.lv==='warn';}).length;
  fxJudge(!nWarn);
  if(nWarn)guideSay('think','还有 '+nWarn+' 个地方要改，改完再检查一次。','There are '+nWarn+' thing(s) to fix — revise and check again.',7000);
  else guideSay('happy','写好了！看看预览，然后发到班级墙。','Done! Look at the preview, then post it to the class wall.',7000);
  pgSet('s-post',3);
}
function renderNotePreview(){
  var P=postDefaults();
  var cover=P.fmt==='video'
    ?'<div class="nc-cover nc-video"><svg width="40" height="40" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"></path></svg><span>'+(P.ctext?esc(P.ctext):'视频笔记 · 在班级墙上传视频')+'</span></div>'
    :(P.cover?'<img class="nc-img" src="'+P.cover+'" alt="封面">':'<div class="nc-cover nc-text">'+esc(P.title||'我的视频笔记')+'</div>');
  var tg=postTags(P.tags);
  var body=[P.greet,P.hook,P.setup,P.make,P.test,P.result].filter(function(x){return x&&x.trim();}).join('\n\n')+(P.q?'\n\n'+P.q:'');
  document.getElementById('note-preview').innerHTML='<div class="nc-head"><span class="fav fav-me">我</span><span class="nc-name">'+esc(S.name||'你')+'</span><span class="nc-follow">关注</span></div>'+cover
    +'<div class="nc-body"><div class="nc-title">'+esc(P.title||'（标题）')+'</div>'
    +'<div class="nc-text-body">'+esc(body).replace(/\n/g,'<br>')+'</div>'
    +(tg.length?'<div class="nc-tags">'+tg.map(esc).join(' ')+'</div>':'')
    +'<div class="nc-date">刚刚</div></div>'
    +'<div class="nc-bar"><span class="nc-say">说点什么…</span><span>'+HEART+'0</span><span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"></path></svg>0</span><span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z"></path></svg>0</span></div>';
}
function renderPublish(){
  var P=postDefaults(),el=document.getElementById('post-publish');
  var h='<div class="dim-h"><span class="dim-num">↗</span><div><div class="dim-title">发到班级墙 <span class="dim-en">Post to the class wall</span></div>'
   +'<div class="dim-sub" data-en="Copy the title and main text, open the class wall (Padlet), create a new post and paste them in, then upload the cover or video.">复制标题和正文，打开班级墙（Padlet），新建帖子粘贴进去，再上传封面或视频。</div></div></div>'
   +'<div class="sf-row"><div class="sf-body"><div class="f-who">标题 Title</div><div class="sf-val">'+esc(P.title)+'</div></div><button type="button" class="sf-copy" onclick="copyText(postDefaults().title,this)">复制</button></div>'
   +'<div class="sf-row"><div class="sf-body"><div class="f-who">正文（含问题和标签）Body (with question &amp; hashtags)</div><div class="sf-val" style="white-space:pre-line">'+esc(postBody(P))+'</div></div><button type="button" class="sf-copy" onclick="copyText(postBody(postDefaults()),this)">复制</button></div>'
   +(P.fmt==='image'&&P.cover?'<div class="sf-row"><div class="sf-body"><div class="f-who">封面图 Cover image</div><img class="f-img" src="'+P.cover+'" alt="封面"></div><a class="sf-copy" download="my-note-cover.jpg" href="'+P.cover+'">下载</a></div>':'')
   +(PADLET_URL?'<a class="pbtn doc-link" href="'+escAttr(PADLET_URL)+'" target="_blank" rel="noopener">打开班级墙 Open the class wall</a>'
     :'<div class="f-empty">老师还没有设置班级墙链接。 The teacher has not added the class wall link yet.</div>')
   +'<label class="confirm-row"><input type="checkbox" id="post-done-chk" '+(S.postDone?'checked':'')+' onchange="markPosted(this.checked)"> 我已经发到班级墙了 I have posted it on the class wall</label>'
   +'<button type="button" class="pbtn" id="post-next" style="margin-top:12px;'+(S.postDone?'':'display:none')+'" onclick="tJump(\'write\')">下一步 · 写评论和回复 Comment &amp; reply →</button>';
  el.innerHTML=h;
}
function markPosted(v){
  if(v)MyWork.capture();
  S.postDone=!!v;var nb=document.getElementById('post-next');if(nb)nb.style.display=S.postDone?'':'none';if(S.postDone){unlock(3);if(!S.postFansGiven){S.postFansGiven=true;addFans(50);}feedbackBar(true,'发布成功！','Posted!',50);}save();renderHub();
  if(S.postDone){fxJudge(true);guideSay('happy','发布成功！接下来写评论，也评论一下同学吧。','Posted! Next, write comments, and comment on your classmates too.',8000);}
}
function peerCheck(v){S.peerDone=v;save();document.getElementById('peer-next').style.display=v?'':'none';
  if(v){fxJudge(true);guideSay('happy','太棒了！同学的视频笔记更热闹了。','Great! Your classmates'+String.fromCharCode(39)+' video notes are livelier now.',6000);}}
function goPeer(){
  document.getElementById('lvbadge').textContent='评论 Comment';
  document.getElementById('peer-box').innerHTML=(PADLET_URL?'<a class="pbtn doc-link" href="'+escAttr(PADLET_URL)+'" target="_blank" rel="noopener">打开班级墙 Open the class wall</a>'
     :'<div class="f-empty">老师还没有设置班级墙链接。 The teacher has not added the class wall link yet.</div>')
    +'<label class="confirm-row"><input type="checkbox" '+(S.peerDone?'checked':'')+' onchange="peerCheck(this.checked)"> 我已经评论了两位同学，也回复了一条评论 I commented on two classmates and replied to one comment</label>'
    +'<button type="button" class="pbtn" id="peer-next" style="margin-top:12px;'+(S.peerDone?'':'display:none')+'" onclick="goAud()">下一步 · 对照观众 <span class="en-x">Audience check</span> →</button>';
  show('s-peer');
}

// ── RICH COMMENTS: emoji + image ──────────────────────────────
var EMOJIS=["😂","🤣","😭","🥹","😍","👍","👏","🔥","💯","❤️","🤔","😮","🙈","✨","🐶"];
// iPhone-style emoji keyboard: a quick row of recent emoji + a full keyboard with categories.
var EKB=[{"k":"smile","ic":"😀","n":"笑脸与人物","e":["😀","😃","😄","😁","😆","😅","🤣","😂","🙂","🙃","🫠","😉","😊","😇","🥰","😍","🤩","😘","😗","☺️","😚","😙","🥲","😋","😛","😜","🤪","😝","🤑","🤗","🤭","🫢","🫣","🤫","🤔","🫡","🤐","🤨","😐","😑","😶","🫥","😏","😒","🙄","😬","😮‍💨","🤥","😌","😔","😪","🤤","😴","😷","🤒","🤕","🤢","🤮","🤧","🥵","🥶","🥴","😵","😵‍💫","🤯","🤠","🥳","🥸","😎","🤓","🧐","😕","🫤","😟","🙁","☹️","😮","😯","😲","😳","🥺","🥹","😦","😧","😨","😰","😥","😢","😭","😱","😖","😣","😞","😓","😩","😫","🥱","😤","😡","😠","🤬","😈","👿","💀","☠️","💩","🤡","👹","👺","👻","👽","👾","🤖","😺","😸","😹","😻","😼","😽","🙀","😿","😾","🙈","🙉","🙊","👋","🤚","🖐️","✋","🖖","🫱","🫲","👌","🤌","🤏","✌️","🤞","🫰","🤟","🤘","🤙","👈","👉","👆","👇","☝️","🫵","👍","👎","✊","👊","🤛","🤜","👏","🙌","🫶","👐","🤲","🤝","🙏","✍️","💅","🤳","💪","👀","👁️","👅","👄","🫦","👶","🧒","👦","👧","🧑","👱","👨","🧔","👩","🧓","👴","👵","🙋","🙆","🙅","🤷","🤦","🙇","💁","🧏","👯","💃","🕺","👫","👭","👬","💏","💑","👪"]},{"k":"animal","ic":"🐻","n":"动物与自然","e":["🐶","🐱","🐭","🐹","🐰","🦊","🐻","🐼","🐻‍❄️","🐨","🐯","🦁","🐮","🐷","🐸","🐵","🐔","🐧","🐦","🐤","🦆","🦅","🦉","🐺","🐗","🐴","🦄","🐝","🐛","🦋","🐌","🐞","🐢","🐍","🦖","🐙","🦑","🦀","🐠","🐟","🐬","🐳","🐋","🦈","🐊","🐅","🐆","🦓","🐘","🦒","🐪","🐫","🦘","🐃","🐂","🐄","🐎","🐖","🐏","🐑","🐐","🦌","🐕","🐩","🐈","🐓","🦃","🦚","🦜","🦢","🕊️","🐇","🐿️","🦔","🌵","🎄","🌲","🌳","🌴","🌱","🌿","☘️","🍀","🍃","🍂","🍁","🍄","🌾","💐","🌷","🌹","🥀","🌺","🌸","🌼","🌻","🌞","🌝","🌛","🌜","🌚","🌕","🌙","🌎","⭐","🌟","✨","⚡","🔥","🌈","☀️","⛅","☁️","🌧️","⛈️","❄️","☃️","⛄","💧","💦","🌊"]},{"k":"food","ic":"🍔","n":"食物与饮料","e":["🍏","🍎","🍐","🍊","🍋","🍌","🍉","🍇","🍓","🫐","🍈","🍒","🍑","🥭","🍍","🥥","🥝","🍅","🍆","🥑","🥦","🥬","🥒","🌶️","🌽","🥕","🧄","🧅","🥔","🍠","🥐","🥯","🍞","🥖","🧀","🥚","🍳","🥞","🧇","🥓","🥩","🍗","🍖","🌭","🍔","🍟","🍕","🥪","🌮","🌯","🥗","🍝","🍜","🍲","🍛","🍣","🍱","🥟","🍤","🍙","🍚","🍘","🍥","🥠","🥮","🍢","🍡","🍧","🍨","🍦","🥧","🧁","🍰","🎂","🍮","🍭","🍬","🍫","🍿","🍩","🍪","🌰","🥜","🍯","🥛","🍼","☕","🍵","🧃","🥤","🧋","🍶","🍺","🍻","🥂","🍷","🥃","🍸","🍹","🧉","🍾","🥢","🍽️"]},{"k":"activity","ic":"⚽","n":"活动","e":["⚽","🏀","🏈","⚾","🎾","🏐","🏉","🎱","🏓","🏸","🏒","🥊","🥋","⛳","🏹","🎣","🤿","🛹","⛸️","🎿","🏂","🏋️","🤸","⛹️","🤺","🏊","🚴","🧗","🏆","🥇","🥈","🥉","🏅","🎖️","🎫","🎟️","🎪","🎭","🎨","🎬","🎤","🎧","🎼","🎹","🥁","🎷","🎺","🎸","🎻","🎲","♟️","🎯","🎳","🎮","🧩"]},{"k":"travel","ic":"🚗","n":"旅行与地点","e":["🚗","🚕","🚙","🚌","🏎️","🚓","🚑","🚒","🚐","🚚","🚲","🛵","🏍️","🚨","🚍","🚘","🚖","🚡","🚠","🚃","🚄","🚅","🚈","🚂","🚆","🚇","✈️","🛫","🛬","🚀","🛸","🚁","⛵","🚤","🛳️","🚢","⚓","🗺️","🗽","🗼","🏰","🏯","🏟️","🎡","🎢","🎠","⛲","🏖️","🏝️","🏜️","🌋","⛰️","🏔️","🗻","🏕️","🏠","🏡","🏢","🏬","🏥","🏦","🏨","🏪","🏫","💒","🏛️","⛩️","🌅","🌄","🌠","🎇","🎆","🌇","🌆","🏙️","🌃","🌌","🌉"]},{"k":"object","ic":"💡","n":"物品","e":["⌚","📱","💻","⌨️","🖥️","🖨️","🖱️","💾","📷","📸","📹","🎥","📞","☎️","📺","📻","⏰","⏳","💡","🔦","🕯️","💸","💵","💴","💰","💳","💎","🔧","🔨","🛠️","⚙️","🔮","💈","💊","🌡️","🧹","🧺","🧻","🛁","🔑","🚪","🛋️","🛏️","🧸","🎁","🎈","🎏","🎀","🎊","🎉","🎎","🏮","🧧","✉️","📩","📦","📮","📝","✏️","📌","📍","✂️","📚","📖","🔖","🔗","📎"]},{"k":"symbol","ic":"❤️","n":"符号","e":["❤️","🧡","💛","💚","💙","💜","🖤","🤍","🤎","💔","❣️","💕","💞","💓","💗","💖","💘","💝","💟","☯️","🆗","🆕","🆒","🆓","🆙","💯","💢","💥","💫","💨","💬","🗨️","🗯️","💭","💤","✅","☑️","✔️","❌","❎","➕","➖","➗","✖️","❓","❔","❕","❗","‼️","⁉️","⭕","🔴","🟠","🟡","🟢","🔵","🟣","⚫","⚪","🟤","🔺","🔻","🔸","🔹","🔶","🔷","💠","🔘","🎵","🎶","〽️","⚠️","🚫","⛔","📵","♻️","🔝","🔜","🆚","🉑","🈶","🈚","🈸","🈺","🅰️","🅱️","🆎","🆑","🅾️","🆘"]}];
function ekbRecent(){var r=null;try{r=JSON.parse(localStorage.getItem('navcsm-emo-recent')||'null');}catch(e){}return (r&&r.length?r:EMOJIS).slice(0,30);}
function ekbBtn(e){return '<button type="button" class="emo" data-e="'+e+'" aria-label="插入 '+e+'">'+e+'</button>';}
function emojiBarHtml(target){
  var rec=ekbRecent();
  var secs='<div class="ekb-sec" data-k="recent"><div class="ekb-lab">常用</div><div class="ekb-g">'+rec.map(ekbBtn).join('')+'</div></div>'
    +EKB.map(function(c){return '<div class="ekb-sec" data-k="'+c.k+'"><div class="ekb-lab">'+c.n+'</div><div class="ekb-g">'+c.e.map(ekbBtn).join('')+'</div></div>';}).join('');
  var tabs='<button type="button" class="ekb-tab on" data-k="recent" aria-label="常用">🕘</button>'
    +EKB.map(function(c){return '<button type="button" class="ekb-tab" data-k="'+c.k+'" aria-label="'+c.n+'">'+c.ic+'</button>';}).join('')
    +'<button type="button" class="ekb-del" aria-label="删除">⌫</button>';
  return '<div class="ekw" data-t="'+target+'"><div class="ekb-quick">'+rec.slice(0,7).map(ekbBtn).join('')
    +'<button type="button" class="ekb-more" aria-expanded="false">😊 <span>更多表情 More emoji</span></button></div>'
    +'<div class="ekb" hidden><div class="ekb-scroll">'+secs+'</div><div class="ekb-tabs">'+tabs+'</div></div></div>';
}
function ekbPos(el){if(document.activeElement===el&&el.selectionStart!=null)return [el.selectionStart,el.selectionEnd];var p=el._ekpos;if(p==null||p>el.value.length)p=el.value.length;return [p,p];}
['input','keyup','click','select','focus','blur'].forEach(function(ev){document.addEventListener(ev,function(e){var el=e.target;if(el&&(el.tagName==='TEXTAREA'||el.tagName==='INPUT')&&el.selectionStart!=null)el._ekpos=el.selectionEnd;},true);});
function ekbTargetEl(t){return t==='post'?document.getElementById(postFocus||'pf-make'):document.getElementById(t);}
function ekbInsert(t,e){
  var el=ekbTargetEl(t);if(!el)return;
  var ab=ekbPos(el),a=ab[0],b=ab[1];
  el.value=el.value.slice(0,a)+e+el.value.slice(b);el._ekpos=a+e.length;try{el.selectionStart=el.selectionEnd=a+e.length;}catch(_){}
  ekbAfter(t,el);
  var r=ekbRecent().filter(function(x){return x!==e;});r.unshift(e);try{localStorage.setItem('navcsm-emo-recent',JSON.stringify(r.slice(0,30)));}catch(_){}
}
function ekbDelete(t){
  var el=ekbTargetEl(t);if(!el)return;var ab=ekbPos(el),a=ab[0],b=ab[1];
  if(a!==b){el.value=el.value.slice(0,a)+el.value.slice(b);}
  else{var before=el.value.slice(0,a),parts;
    try{parts=Array.from(new Intl.Segmenter('zh',{granularity:'grapheme'}).segment(before),function(x){return x.segment;});}catch(_){parts=Array.from(before);}
    parts.pop();var nb=parts.join('');el.value=nb+el.value.slice(a);a=nb.length;}
  el._ekpos=a;try{el.selectionStart=el.selectionEnd=a;}catch(_){}ekbAfter(t,el);
}
function ekbAfter(t,el){if(el.id==='comment-input'){S.comment=el.value;save();}if(t==='post'&&typeof postInput==='function')postInput();}
document.addEventListener('mousedown',function(e){if(e.target.closest&&e.target.closest('.ekw button'))e.preventDefault();},true);
document.addEventListener('click',function(e){
  var w=e.target.closest&&e.target.closest('.ekw');if(!w)return;var t=w.getAttribute('data-t');
  var b=e.target.closest('button');if(!b)return;
  if(b.classList.contains('emo')){ekbInsert(t,b.getAttribute('data-e'));return;}
  if(b.classList.contains('ekb-more')){var k=w.querySelector('.ekb'),open=k.hidden;k.hidden=!open;b.setAttribute('aria-expanded',String(open));
    b.querySelector('span').textContent=open?'收起 Less':'更多表情 More emoji';
    if(open){try{if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();}catch(_){}
      var sc=k.querySelector('.ekb-scroll');sc.onscroll=function(){ekbSync(w);};}
    return;}
  if(b.classList.contains('ekb-tab')){var sec=w.querySelector('.ekb-sec[data-k="'+b.getAttribute('data-k')+'"]');var sc2=w.querySelector('.ekb-scroll');if(sec)sc2.scrollTo({left:sec.offsetLeft-sc2.offsetLeft,behavior:'smooth'});return;}
  if(b.classList.contains('ekb-del')){ekbDelete(t);return;}
});
function ekbSync(w){var sc=w.querySelector('.ekb-scroll'),x=sc.scrollLeft+20,cur='recent';
  w.querySelectorAll('.ekb-sec').forEach(function(s){if(s.offsetLeft-sc.offsetLeft<=x)cur=s.getAttribute('data-k');});
  w.querySelectorAll('.ekb-tab').forEach(function(tb){tb.classList.toggle('on',tb.getAttribute('data-k')===cur);});}
function insertEmoji(id,e){
  var t=document.getElementById(id);if(!t)return;
  var a=t.selectionStart!=null?t.selectionStart:t.value.length,b=t.selectionEnd!=null?t.selectionEnd:t.value.length;
  t.value=t.value.slice(0,a)+e+t.value.slice(b);t.focus();t.selectionStart=t.selectionEnd=a+e.length;
  if(id==='comment-input'){S.comment=t.value;save();}
}
function pickCommentImg(input){
  var f=input.files&&input.files[0];if(!f)return;
  var rd=new FileReader();
  rd.onload=function(){
    var img=new Image();
    img.onload=function(){
      var M=640,w=img.width,h=img.height,k=Math.min(1,M/Math.max(w,h));
      var c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      S.commentImg=c.toDataURL('image/jpeg',0.82);save();renderCommentImg();
      document.getElementById('comment-err').classList.remove('on');
    };
    img.src=rd.result;
  };
  rd.readAsDataURL(f);input.value='';
}
function removeCommentImg(){S.commentImg='';save();renderCommentImg();}
function renderCommentImg(){
  var el=document.getElementById('comment-img-preview');if(!el)return;
  el.innerHTML=S.commentImg?'<div class="img-thumb"><img src="'+S.commentImg+'" alt="你的评论图片 Your comment image"><button type="button" class="img-x" aria-label="删除图片 Remove image" onclick="removeCommentImg()">×</button></div>':'';
}
function hasEmoji(t){try{return /\p{Extended_Pictographic}/u.test(t);}catch(e){return false;}}

// ── SUBMIT TO THE TEACHER VIA A SURVEY (问卷星 / Google Forms / Qualtrics / Microsoft Forms…) ──
// Put the survey link here, or open the site with ?survey=<link>.
// Only the teacher can see the responses — students never see each other's comments.
var SURVEY_URL='https://forms.cloud.microsoft/r/fAznXb6DEc';
// Microsoft Forms pre-filled link: the site fills in the student's answers automatically.
// Question IDs come from the form's "Get pre-filled URL" link.
var SURVEY_PREFILL={
  base:'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=NlYJ61IQlUiVKx_53x0RIXR39e1RwQVPvPx3i4MEO6hUM0E4TExZNktQN05UUk9NV0dPR0c2TFNFWC4u',
  name:'r40f4283ded33491a96ecc6bb0bac6feb',     // Q1 姓名
  comment:'r2065e1c8aeb3422ab9dcb7b43f84cef4',  // Q2 我的评论
  choice:'r27773b9a29984e8eb9e0da8d940ce3bb',   // Q3 回复的是哪一条（单选）
  reply:'r9606f9100ce74e1a9f16f6ab1258323a',    // Q4 我的回复
  // exact option text in the form, wrapped in quotes; add the other two when known
  choices:{young:'"为啥染了黑头发显得更年轻了呢？How come dyeing his hair black makes him look younger?"',musk:'"变成马斯克了哥。Bro, you turned into Musk."',feixiang:'"铁蛋还是黑头发显得你高级，有点像费翔。Tyler, black hair really makes you look classy — you look a bit like Fei Xiang. (Fei Xiang is a well-known Chinese-American singer)"'}
};
function surveyLink(){
  if(!SURVEY_PREFILL||!SURVEY_PREFILL.base)return SURVEY_URL;
  var P=SURVEY_PREFILL,q=[];
  var add=function(k,v){if(k&&v)q.push(k+'='+encodeURIComponent(v));};
  add(P.name,S.name);
  add(P.comment,S.comment||(S.commentImg?'（只有图片，图片见上传题）':''));
  if(S.reply&&S.replyTo){add(P.choice,P.choices[S.replyTo]);add(P.reply,S.reply);}
  return P.base+(q.length?'&'+q.join('&'):'');
}
(function(){var m=location.search.match(/[?&](?:survey|doc)=([^&]+)/);if(m){try{SURVEY_URL=decodeURIComponent(m[1]);}catch(e){}}})();
function flashBtn(btn,txt){var o=btn.getAttribute('data-label')||btn.textContent;btn.setAttribute('data-label',o);btn.textContent=txt;setTimeout(function(){btn.textContent=o;},2000);}
function fallbackCopy(text){var t=document.createElement('textarea');t.value=text;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();var ok=false;try{ok=document.execCommand('copy');}catch(e){}t.remove();return ok;}
function copyText(text,btn){
  var done=function(){flashBtn(btn,'已复制 ✓');};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done,function(){if(fallbackCopy(text))done();else flashBtn(btn,'请手动复制');});
  else if(fallbackCopy(text))done();else flashBtn(btn,'请手动复制');
}
function submitFields(){
  var f=[];
  f.push({k:'name',cn:'姓名',en:'Name',v:S.name||''});
  f.push({k:'comment',cn:'我的评论',en:'My comment',v:S.comment||(S.commentImg?'（只有图片）':'')});
  // the reply always carries the comment it answers, so the teacher sees the context in one answer
  if(S.reply&&S.replyTo){var rc=rcById(S.replyTo);f.push({k:'replyto',cn:'我回复的评论（在问卷的选择题里选这一条）',en:'The comment I replied to (choose this one in the multiple-choice question of the form)',v:rc.cn,pick:true});f.push({k:'reply',cn:'我的回复（含原评论）',en:'My reply (including the original comment)',v:'【原评论】'+rc.who+'：'+rc.cn+'\n【我的回复】'+S.reply});}
  return f;
}
function copyField(k,btn){var f=submitFields().filter(function(x){return x.k===k;})[0];if(f)copyText(f.v,btn);}
function copyAll(btn){copyText(submitFields().map(function(x){return x.cn+' '+x.en+'：'+x.v;}).join('\n'),btn);}
function renderSubmit(){
  var el=document.getElementById('submit-box');if(!el)return;
  var h='<div class="dim-h"><span class="dim-num">✉</span><div><div class="dim-title">提交给老师 <span class="dim-en">Submit to your teacher</span></div>'
    +'<div class="dim-sub" data-en="Submit your comment with the form; only the teacher can see it. Copy each item below into the matching question.">用问卷提交评论，只有老师看得到。把下面每一项复制到对应的题目。</div></div></div>';
  if(!S.comment&&!S.commentImg){el.innerHTML=h+'<div class="f-empty">先写好评论再提交。 Write your comment first.</div>';return;}
  h+='<label class="f-who" for="submit-name">你的名字 Your name</label><input class="name-input" id="submit-name" style="margin:4px 0 10px" value="'+escAttr(S.name||'')+'" placeholder="写上你的名字 / Your name" oninput="S.name=this.value;save();updateSubmitPreview()"/>'
    +'<div id="submit-fields"></div>'
    +'<div class="submit-steps">'
    +(SURVEY_URL?'<a class="pbtn doc-link" id="survey-link" href="'+escAttr(surveyLink())+'" target="_blank" rel="noopener">打开问卷（已自动填好）Open the survey — pre-filled</a>'
      +'<div class="rich-tip" style="margin:0" data-en="The answers are already filled in. Check them, upload a picture if you have one, then submit. If something is missing, use “复制” (Copy) above.">答案已经填好了。检查一下，有图就上传，然后提交。缺了哪项，就用上面的“复制”。</div>'
      :'<div class="f-empty">老师还没有设置问卷链接。 The teacher has not added the survey link yet.</div>')
    +'</div>';
  el.innerHTML=h;updateSubmitPreview();
}
function updateSubmitPreview(){
  var sl=document.getElementById('survey-link');if(sl)sl.href=surveyLink();
  var el=document.getElementById('submit-fields');if(!el)return;
  el.innerHTML=submitFields().map(function(f){
    return '<div class="sf-row"><div class="sf-body"><div class="f-who">'+f.cn+' <span class="dim-en">'+f.en+'</span></div><div class="sf-val" style="white-space:pre-line">'+(f.v?esc(f.v):'<span class="f-empty">（空）</span>')+'</div></div>'
      +(f.pick?'<span class="sf-pick">选这条</span>':'<button type="button" class="sf-copy" onclick="copyField(\''+f.k+'\',this)">复制</button>')+'</div>';
  }).join('')
  +(S.commentImg?'<div class="sf-row"><div class="sf-body"><div class="f-who">评论图片 <span class="dim-en">Comment image</span> · 在问卷的“上传图片”题里上传</div><img class="f-img" src="'+S.commentImg+'" alt="评论图片"></div>'
    +'<a class="sf-copy" download="my-comment-image.jpg" href="'+S.commentImg+'">下载</a></div>':'');
}

// ── COMMENT CRITERIA ──────────────────────────────────────────
var commentCriteria=[
  {id:'target',text:'回应了视频里一个具体的地方（哪个阶段、哪个画面）',en:'It responds to one specific part of the video (a stage or a moment)'},
  {id:'new',text:'说了新东西（比如一个新的比较、一个问题），不只是附和',en:'It adds something new (a fresh comparison or a question), not just agreement'},
  {id:'tone',text:'用表情包或语气词表明语气（比如「哈哈」、笑哭表情）',en:'It shows its tone with a sticker, emoji or particle (e.g. 哈哈, a laughing emoji)'},
  {id:'address',text:'称呼合适，听起来像网友随口说的（比如铁蛋、蛋哥、哥）',en:'Terms of address fit, and it sounds like a real user (e.g. 铁蛋, 蛋哥, 哥)'},
  {id:'warm',text:'语气友好，不会让博主不舒服',en:'The tone is friendly and would not make the creator uncomfortable'}
];

// ── RULE-BASED LANGUAGE CHECK ─────────────────────────────────
// Catches common learner issues only; not a full grammar checker.
var OK_LATIN=['tyler','ok','app','vlog','diy','up','ps','yyds','emo','cp'];
var GRAMMAR_RULES=[
  {re:/(说|写|画|长|做|变|唱|讲|打扮|化|染|演|拍|剪|笑|学|玩|跳|吃|穿)的(很|太|真|好|特别|非常|挺|不错|有点|真的)/g,
   cn:'「{m}」：动词后面说明程度时用「得」，不用「的」。比如「说得很好」「画得不错」。',
   en:'When describing the degree after a verb, use 得, not 的. For example 说得很好, 画得不错.'},
  {re:/(很|非常|太|特别|挺|超|十分)(很|非常|太|特别|挺|超|十分)/g,
   cn:'「{m}」：两个程度副词连在一起了，用一个就够了。',
   en:'Two degree adverbs are together; one is enough.'},
  {re:/(?:^|[^真可就还总也倒硬])是(?:很|非常|特别|挺|超)/g,clean:function(m){return m.slice(m.indexOf('是'));},
   cn:'「{m}」：形容词前面一般不加「是」。说「他很帅」，不说「他是很帅」。',
   en:'Usually don\u0027t put 是 before an adjective. Say 他很帅, not 他是很帅.'},
  {re:/(我|你|他|她|我们|大家)(很|非常|太)(喜欢|爱|想)(很|非常|太)/g,
   cn:'「{m}」：程度副词的位置重复了，检查一下句子结构。',
   en:'The degree adverb is repeated; check the sentence structure.'},
  {re:/[\u4e00-\u9fff]?[\u4e00-\u5f96\u5f98-\u9fff](很|非常|特别|挺|十分)(?=[，,。.！!？?~～\s]|$)/g,
   cn:'「{m}」：「很、非常、特别」这类词要放在动词或形容词<strong>前面</strong>。说「我很喜欢」，不说「我喜欢很」。',
   en:'Words like 很, 非常, 特别 go BEFORE the verb or adjective. Say 我很喜欢, not 我喜欢很.'},
  {re:/(太|很|真|非常|特别|好)(好|棒|帅|溜|厉害|好看|漂亮|地道|流利|可爱|年轻|高级|有意思)了?(中文|汉语|普通话|头发|发型|造型|眼睛|眉毛|家人|一家人|孩子|老公|视频|实验)/g,
   cn:'「{m}」：说的对象要放在<strong>前面</strong>。说「中文太好了」「造型很好看」，不说「太好了中文」。',
   en:'Put the thing you are talking about FIRST. Say 中文太好了 or 造型很好看, not 太好了中文.'},
  {re:/(一个|一位|这个|那个)(人们|们)/g,
   cn:'「{m}」：「们」表示复数，前面不用「一个」「这个」。',
   en:'们 shows plural, so don\u0027t put 一个 or 这个 before it.'}
];
var TIP_RULES=[
  {re:/太([\u4e00-\u9fff0-9]{1,4}?)(?=[，,。.！!？?~～\s]|$)/g,
   test:function(m){return m.indexOf('了')<0&&!/[啦吧呀啊]$/.test(m);},
   cn:'「{m}」：口语里「太……了」常常一起用，比如「太好看了」「太可以了」。',
   en:'In spoken Chinese, 太……了 are often used together, for example 太好看了, 太可以了.'}
];
var ORAL_MARKERS=['哈哈','哇','啊','呀','吧','呢','啦','嘛','绝了','笑死','救命','真的','太可以了','太6了','好家伙','谁懂','属于是','家人们','姐妹们','宝子'];
function langCheck(t,opts){
  var minHan=(opts&&opts.minHan)||5;var noun=(opts&&opts.noun)||'评论';
  var out=[];
  var han=(t.match(/[\u4e00-\u9fff]/g)||[]).length;
  var NAME_TYPOS=['tyle','tylor','tyller','tayler','tailer','tiler','tylar','tylr','tyer'];
  var nameTypos=(t.match(/[A-Za-z]+/g)||[]).filter(function(w){return NAME_TYPOS.indexOf(w.toLowerCase())>=0;});
  var latin=(t.match(/[A-Za-z]+/g)||[]).filter(function(w,i,a){return OK_LATIN.indexOf(w.toLowerCase())<0&&NAME_TYPOS.indexOf(w.toLowerCase())<0&&a.indexOf(w)===i;});
  if(nameTypos.length)out.push({lv:'warn',cn:'「'+nameTypos[0]+'」：名字拼错了？应该是 Tyler，也可以用他的中文名「铁蛋」。',en:'“'+nameTypos[0]+'”: is the name misspelled? It should be Tyler — or use his Chinese name 铁蛋.'});
  // 1 Chinese
  if(han===0)out.push({lv:'warn',cn:'评论里没有汉字，请用中文写。',en:'There are no Chinese characters in the comment. Please write in Chinese.'});
  else out.push({lv:'ok',cn:'用中文写作。',en:'Written in Chinese.'});
  // 2 English words
  if(latin.length)out.push({lv:'warn',cn:'评论里有英文单词：'+latin.join('、')+'。试试用中文表达。',en:'Your comment contains English words: '+latin.join(', ')+'. Try saying them in Chinese.'});
  // 3 length
  if(han>0&&han<minHan)out.push({lv:'warn',cn:noun+'有点短（'+han+' 个汉字）。可以再加一两句，说得更具体一点。',en:'Your comment is quite short ('+han+' characters). Add a sentence about what exactly you liked.'});
  else if(han>(noun==='评论'?100:600))out.push({lv:'tip',cn:noun+'比较长（'+han+' 个汉字）。'+(noun==='评论'?'小红书评论通常比较短，可以挑最想说的一两句。':''),en:'Your comment is long ('+han+' characters). Xiaohongshu comments are usually short — pick the one or two things you most want to say.'});
  else if(han>0)out.push({lv:'ok',cn:'长度合适（'+han+' 个汉字）。',en:'Good length ('+han+' characters).'});
  // 4 grammar
  var gHits=0;
  GRAMMAR_RULES.forEach(function(r){(t.match(r.re)||[]).forEach(function(m){if(r.clean)m=r.clean(m);gHits++;out.push({lv:'warn',cn:r.cn.replace(/<\/?strong>/g,'').replace('{m}',m),en:r.en});});});
  TIP_RULES.forEach(function(r){(t.match(r.re)||[]).forEach(function(m){if(r.test(m)){out.push({lv:'tip',cn:r.cn.replace('{m}',m),en:r.en});}});});
  if(han>0&&!gHits)out.push({lv:'ok',cn:'没有发现常见的语法问题（自动检查不能发现所有错误）。',en:'No common grammar problems found (the automatic check can\u0027t find every error).'});
  // 5 punctuation
  if(/[\u4e00-\u9fff][,.?!;:]|[,.?!;:][\u4e00-\u9fff]/.test(t))
    out.push({lv:'tip',cn:'中文句子里一般用全角标点：，。？！',en:'Chinese sentences normally use full-width punctuation: ，。？！'});
  // 6 highlight: casual / online expressions
  if(hasEmoji(t))out.push({lv:'good',cn:'亮点：用了表情，语气更生动。',en:'Highlight: you used emoji, so the tone is livelier.'});
  var used=ORAL_MARKERS.filter(function(w){return t.indexOf(w)>=0;});
  if(used.length)out.push({lv:'good',cn:'亮点：用了口语表达「'+used.slice(0,4).join('」「')+'」，读起来像真实的评论。',en:'Nice: you used casual expressions ('+used.slice(0,4).join(', ')+'), which makes it read like a real comment.'});
  return out;
}
var LV_MARK={ok:'✓',good:'★',warn:'!',tip:'i'};
function renderLangCheck(res){
  document.getElementById('lang-check').innerHTML=res.map(function(r){
    return '<div class="lc-item lc-'+r.lv+'"><span class="lc-mark" aria-hidden="true">'+LV_MARK[r.lv]+'</span>'
      +'<div class="lc-body" data-en="'+escAttr(r.en)+'">'+esc(r.cn)+'</div></div>';
  }).join('');
}

// ── HUB ──────────────────────────────────────────────────────
var PATH=[
  {lv:0,t:'Lesson 1 · 语言基础',en:'Language basics',tasks:[
    {k:'watch',n:'看视频',en:'Watch',ic:'play',done:function(){return !!S.videoSeen;},go:function(){goWatch();}},
    {k:'script',n:'边听边读',en:'Listen & read',ic:'book',done:function(){return !!S.scriptSeen;},go:function(){goScript();}},
    {k:'cards',n:'单词练习',en:'Word practice',ic:'cards',done:function(){return !!(S.cardsDone||S.cardRound);},go:function(){prDeck=COURSE===1?'tyler':'core'+COURSE;S.book=prDeck;goCards();}},
    {k:'games',n:'词汇游戏',en:'Word games',ic:'tiles',done:function(){return !!S.gamesDone;},go:function(){goGames();}}]},
  {lv:1,t:'Lesson 2 · 理解',en:'Understand',tasks:[
    {k:'quiz',n:'理解题',en:'Comprehension',ic:'question',needVideo:1,done:function(){return quizAllAnswered();},go:function(){tJump('quiz');}},
    {k:'stage',n:'视频结构',en:'Video structure',ic:'steps',needVideo:1,done:function(){return stagingDone();},go:function(){tJump('staging');}},
  {k:'modes',n:'它是怎么出现的',en:'How does it appear?',ic:'film',needVideo:1,done:function(){return modesDone();},go:function(){tJump('modes');}},
    {k:'choices',n:'看博主的选择',en:'The creator’s choices',ic:'search',needVideo:1,done:function(){return ccDone();},go:function(){tJump('choices');}}]},
  {lv:3,t:'Lesson 3 · 看评论',en:'Read comments',desc:['先选择同一主题的评论，再分析高赞评论受欢迎的原因','First group comments by topic, then explain what might make a comment popular'],tasks:[
    {k:'read',n:'选择同一主题的评论',en:'Select comments on the same topic',ic:'bubbles',done:function(){return !!(S.dmDone&&S.dmDone[0]&&S.dmDone[1]&&S.dmDone[2]);},go:function(){var d=S.dmDone||[];for(var i=0;i<3;i++){if(!d[i]){tJump('dm'+i);return;}}tJump('dm0');}},
    {k:'likes',n:'看这条评论为什么最火',en:'Why is this comment the most popular?',ic:'search',done:function(){return !!S.likeGuess;},go:function(){tJump('likes');}}]},
];
var UNIT_LV={lv:2,unit:1,t:'单元任务 · 发帖和评论',en:'Unit project: post & comment',tasks:[
    {k:'cmp',n:'比较三个视频',en:'Compare the three videos',ic:'search',done:function(){return cmpDone();},go:function(){tJump('cmp');}},
    {k:'anat',n:'认识视频笔记',en:'Anatomy of a note',ic:'search',done:function(){return !!S.postIntroSeen;},go:function(){tJump('postintro');}},
    {k:'plan',n:'规划我的挑战',en:'Plan my challenge',ic:'steps',done:function(){return planDone();},go:function(){tJump('plan');}},
    {k:'post',n:'发一条笔记',en:'Write & share',ic:'pen',done:function(){return !!S.postDone;},go:function(){tJump('post');}},
    {k:'write',n:'写评论、回复',en:'Comment & reply',ic:'reply',done:function(){return !!(S.formDone||(S.commentChecked&&S.reply));},go:function(){tJump('write');}},
    {k:'peer',n:'给同学评论',en:'Classmates',ic:'people',done:function(){return !!S.peerDone;},go:function(){tJump('peer');}},
    {k:'aud',n:'对照观众',en:'Audience check',ic:'bubbles',done:function(){return audDone();},go:function(){tJump('aud');}}]};
var UNIT_MODE=false,SOON_L3={lv:3,soon:1,t:'Lesson 3 · 看评论',en:'Read comments',desc:['这条视频的评论练习即将推出','Comment practice for this video is coming soon'],tasks:[]};
function coursePath(n){return n===1?PATH_FULL.slice():PATH_FULL.slice(0,2).concat([SOON_L3]);}
function enterUnit(){if(UNIT_MODE)return;if(COURSE!==1)switchCourse(1);UNIT_MODE=true;PATH=[UNIT_LV];pathDoneSnapshot=null;}
function exitUnit(){if(!UNIT_MODE)return;UNIT_MODE=false;PATH=coursePath(COURSE);pathDoneSnapshot=null;}
var UNIT_SCR={'s-cmp':1,'s-postintro':1,'s-plan':1,'s-post':1,'s-write':1,'s-reply':1,'s-peer':1,'s-write-summary':1,'s-aud':1};
function openUnitProject(){HUB_OPEN.project=true;enterUnit();renderHub();show('s-hub');}
function unitProgress(){var d=0;UNIT_LV.tasks.forEach(function(t){if(t.done())d++;});return [d,UNIT_LV.tasks.length];}
var pathDoneSnapshot=null,pathCuePending=null,pathCueTimer=null;
function pathRewardDog(level){return ['dog-20.webp','dog-14.webp','dog-18.webp','dog-16.webp'][level]||'dog-16.webp';}
function pathCueData(level,task){
  var next=pathCurrent(),crossed=!next||next[0]>level;
  if(!next)return {cn:UNIT_MODE?'单元项目完成了！':'这条视频的任务已完成！',en:UNIT_MODE?'Project complete!':'Video tasks complete!',dog:pathRewardDog(level)};
  var nxt=PATH[next[0]].tasks[next[1]];
  return {cn:(crossed?'这一课完成了！':'完成「'+task.n+'」！')+' 下一步：'+nxt.n,
    en:(crossed?'Lesson complete!':'Finished “'+task.en+'”.')+' Next: '+nxt.en,
    dog:crossed?pathRewardDog(level):null};
}
function showPathCue(){
  if(!pathCuePending)return;
  var el=document.getElementById('path-feedback');if(!el)return;
  var cue=pathCuePending;pathCuePending=null;
  el.innerHTML=(cue.dog?'<img class="path-reward-dog" src="./dog-variants/'+cue.dog+'" alt="">':'')
    +'<span><b>'+esc(cue.cn)+'</b><small>'+esc(cue.en)+'</small></span>';
  el.hidden=false;el.classList.remove('in');void el.offsetWidth;el.classList.add('in');
  clearTimeout(pathCueTimer);pathCueTimer=setTimeout(function(){el.classList.remove('in');el.hidden=true;},6200);
}
// All tasks can be opened for preview; completion is tracked independently.
function pathTaskOpen(){return true;}
function pathCurrent(){for(var a=0;a<PATH.length;a++)for(var b=0;b<PATH[a].tasks.length;b++){var t=PATH[a].tasks[b];if(!t.done()&&pathTaskOpen(PATH[a],t))return [a,b];}return null;}

// ── Line icons in the site's own style (Suzhou garden window, seal, brush, cloud) ──
var ICO={
 brush:'<path d="M19.5 3.5 11 13"/><path d="M11 13c-1.6-.6-3.6.2-4.3 2.1-.5 1.4-.9 2.8-2.7 3.9 2.9.9 6.2.1 7.6-1.9.8-1.2.6-2.9-.6-4.1z"/>',
 window:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="12" r="6"/><path d="M12 6v12M6 12h12"/>',
 seal:'<rect x="8.5" y="3" width="7" height="8" rx="2.5"/><path d="M5 13.5h14v5H5z"/><path d="M4 21h16"/>',
 cloud:'<path d="M6 5h12a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-6l-4 3v-3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z"/><path d="M9 12.2a1.8 1.8 0 1 1 3 1.3 1.2 1.2 0 1 0 2.2-.9"/>',
 play:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.2v5.6l4.8-2.8z"/>',
 book:'<path d="M3 5h6a3 3 0 0 1 3 3v11a2.5 2.5 0 0 0-2.5-2.5H3z"/><path d="M21 5h-6a3 3 0 0 0-3 3v11a2.5 2.5 0 0 1 2.5-2.5H21z"/>',
 cards:'<rect x="3.5" y="7.5" width="12" height="13" rx="2"/><path d="M8 4.5h10.5a2 2 0 0 1 2 2V17"/>',
 tiles:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="3.5"/>',
 question:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2.9-1.2 1.7"/><path d="M12 16.6v.4"/>',
 steps:'<path d="M3 19h5v-4.5h5V10h5V5.5h3"/><path d="M3 19h18"/>',
 film:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7.5 5v14M16.5 5v14M3 9.5h4.5M3 14.5h4.5M16.5 9.5H21M16.5 14.5H21"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
 pen:'<path d="M15 4.5 19.5 9 9 19.5H4.5V15z"/><path d="m13 6.5 4.5 4.5"/>',
 bubbles:'<path d="M4 4.5h10a2 2 0 0 1 2 2V12a2 2 0 0 1-2 2H9l-3 2.5V14H4a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2z"/><path d="M18.5 9H20a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v2.5L16 18h-3a2 2 0 0 1-2-1.5"/>',
 reply:'<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-4 3v-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="m10 8.5-2.5 2.5 2.5 2.5"/><path d="M7.5 11H15"/>',
 people:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M15.8 14.2c2.8.2 5.2 2.4 5.2 5.3"/>',
 mail:'<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>',
 flag:'<path d="M5 21V4"/><path d="M5 4.5h12l-2.5 4 2.5 4H5"/>',
 lock:'<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 sad:'<circle cx="12" cy="12" r="9"/><path d="M8.5 16.5c1.8-2 5.2-2 7 0"/><path d="M9 9.5v.5M15 9.5v.5"/>',
 meh:'<circle cx="12" cy="12" r="9"/><path d="M8.5 15h7"/><path d="M9 9.5v.5M15 9.5v.5"/>',
 happy:'<circle cx="12" cy="12" r="9"/><path d="M8.5 13.5c1.8 2.2 5.2 2.2 7 0"/><path d="M9 9.5v.5M15 9.5v.5"/>'};
function ico(n,sz,sw){return '<svg class="ico" width="'+(sz||20)+'" height="'+(sz||20)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICO[n]||'')+'</svg>';}
var LV_STY=[{e:'brush',c:'#9F5E25',bg:'#F8ECE1'},{e:'window',c:'#3F666C',bg:'#E8F0F1'},{e:'seal',c:'#CA5C31',bg:'#F6EFEA'},{e:'cloud',c:'#436139',bg:'#E7EFE4'}];
try{setTimeout(function(){loadContent();appBadge();},300);}catch(e){}
function setLvBadge(n){var l=['语言基础 Basics','理解 Understand','发帖 Post','评论 Comment'];var b=document.getElementById('lvbadge');if(b)b.textContent=l[n]||'';}
var HUB_OPEN={};
function hubToggle(a){HUB_OPEN[UNIT_MODE?'project':a]=!hubIsOpen(a);renderHub();}
function hubIsOpen(a){if(UNIT_MODE)return HUB_OPEN.project!==false;if(HUB_OPEN[a]!=null)return HUB_OPEN[a];if(window.matchMedia&&window.matchMedia('(min-width:800px)').matches)return true;var c=pathCurrent();return c?c[0]===a:a===0;}
function renderHub(){
  var cur=pathCurrent(),h='<div class="lv-list">',done=0,total=0,newlyDone=null;
  var doneNow=PATH.map(function(lv){return lv.tasks.map(function(t){return !!t.done();});});
  if(pathDoneSnapshot){for(var pa=0;pa<doneNow.length;pa++)for(var pb=0;pb<doneNow[pa].length;pb++)if(doneNow[pa][pb]&&!(pathDoneSnapshot[pa]&&pathDoneSnapshot[pa][pb]))newlyDone=[pa,pb];}
  pathDoneSnapshot=doneNow;
  PATH.forEach(function(lv,a){
    var st=UNIT_MODE?LV_STY[3]:(LV_STY[a]||LV_STY[0]),ld=0,th='';
    if(lv.tasks.length<=1&&!lv.unit){var t1=lv.tasks[0],d1=t1&&t1.done(),o1=t1&&pathTaskOpen(lv,t1),c1=cur&&cur[0]===a;if(t1){total++;if(d1)done++;}
      h+='<div class="lv-card lv-one'+(c1?' cur':'')+(d1?' all':'')+(lv.soon?' soon':'')+'" style="--c:'+st.c+';--bg:'+st.bg+'">'
        +'<button type="button" class="lv-hd" data-path="'+a+'-0" '+(t1?'onclick="pathGo('+a+',0)"':'onclick="toast(\'即将推出，敬请期待。\',\'Coming soon.\')"')+'><span class="lv-emo">'+ico(st.e,24,1.7)+'</span><span class="lv-tt"><small>LESSON '+(a+1)+'</small><b>'+lv.t.split(' · ')[1]+'<i class="dim-en"> '+lv.en+'</i></b>'+(lv.desc?'<span class="lv-desc">'+esc(lv.desc[0])+'<span class="en-x"> · '+esc(lv.desc[1])+'</span></span>':'')+'</span>'
        +'<span class="lv-pill">'+(lv.soon?'即将推出':d1?'✓ 完成':!o1?ico('lock',14,2):c1?'开始 ▶':'进入 ›')+'</span></button></div>';return;}
    lv.tasks.forEach(function(t,b){
      total++;var d=t.done();if(d){done++;ld++;}
      var open=pathTaskOpen(lv,t),isCur=cur&&cur[0]===a&&cur[1]===b;
      th+='<button type="button" data-path="'+a+'-'+b+'" class="lv-t'+(d?' done':'')+(isCur?' cur':'')+(!open?' lk':'')+'" onclick="pathGo('+a+','+b+')" aria-label="'+t.n+(d?' 已完成':'')+(!open?' 未解锁':'')+'">'
        +'<span class="lv-ic">'+ico(d?'check':(!open?'lock':t.ic),17,d?2.6:1.9)+'</span><span class="lv-tx"><b>'+t.n+'</b><small class="dim-en">'+t.en+'</small></span>'+(isCur?'<span class="lv-go">▶</span>':'')+'</button>';
    });
    var all=ld===lv.tasks.length,openLv=hubIsOpen(a),nm=lv.t.split(' · ')[1];
    h+='<div class="lv-card'+(openLv?' open':'')+(cur&&cur[0]===a?' cur':'')+(all?' all':'')+'" style="--c:'+st.c+';--bg:'+st.bg+'">'
      +'<button type="button" class="lv-hd" onclick="hubToggle('+a+')" aria-expanded="'+openLv+'"><span class="lv-emo">'+ico(st.e,24,1.7)+'</span><span class="lv-tt"><small>'+(lv.unit?'UNIT PROJECT':'LESSON '+(a+1))+'</small><b>'+nm+'<i class="dim-en"> '+lv.en+'</i></b></span>'
      +'<span class="lv-cnt">'+(all?'✓ ':'')+ld+'/'+lv.tasks.length+'</span><span class="lv-chev">'+(openLv?'⌃':'⌄')+'</span></button>'
      +(openLv?''
+'<div class="lv-tasks">'+th+'</div>':'')+'</div>';
  });
  document.getElementById('hub-cards').innerHTML=h+'</div>';
  courseHeader(cur,done);
  var f=document.getElementById('unit-bar-fill');if(f)f.style.width=Math.round(done/total*100)+'%';
  var scope=UNIT_MODE?'单元项目':'本视频';document.querySelector('.hb-progress-label').textContent=scope+' · '+done+' / '+total;
  const track=document.querySelector('.hb-bar');track.setAttribute('aria-valuenow',done);track.setAttribute('aria-valuemax',total);track.setAttribute('aria-label',scope+'进度');
  var pn=document.getElementById('unit-prog-n');if(pn)pn.textContent=done+'/'+total;
  
checkBadges();tabDot();
  if(typeof goalTile==='function')goalTile();if(typeof recapCheck==='function')recapCheck();
  if(newlyDone){
    var completed=PATH[newlyDone[0]].tasks[newlyDone[1]];
    pathCuePending=pathCueData(newlyDone[0],completed);
    var doneEl=document.querySelector('.lv-t[data-path="'+newlyDone[0]+'-'+newlyDone[1]+'"]');
    if(doneEl)doneEl.classList.add('just-done');
    var nextEl=document.querySelector('.lv-t.cur');if(nextEl)nextEl.classList.add('just-next');
    setTimeout(function(){document.querySelectorAll('.lv-t.just-done,.lv-t.just-next').forEach(function(el){el.classList.remove('just-done','just-next');});},750);
  }
  var activeScreen=document.querySelector('.screen.on');
  if(pathCuePending&&activeScreen&&activeScreen.id==='s-hub')showPathCue();
}
function pathGo(a,b){var lv=PATH[a],t=lv.tasks[b];
  if(!t||!t.go)return;
  setLvBadge(lv.lv);
  t.go();}
function hubContinue(){var c=pathCurrent();if(c)pathGo(c[0],c[1]);else showReport();}
var UNITS=[{n:1,name:'挑战类视频',en:'Challenge videos',ex:'例子：铁蛋「我的新形象有没有很惊艳」',exen:'Example: Tyler’s makeover challenge',live:true},
  {n:2,name:'Genre 2',en:'Coming soon',live:false},{n:3,name:'Genre 3',en:'Coming soon',live:false}];
function pathProgress(){var d=0,t=0;PATH.forEach(function(lv){lv.tasks.forEach(function(x){t++;if(x.done())d++;});});return [d,t];}
// Units that are not out yet are hidden (the "更多单元正在制作中" line below the list says more are coming).
var SHOW_SOON_UNITS=false;
function renderHome(){var pr=pathProgress(),h='';
  UNITS.forEach(function(u){
    if(u.live){var pct=Math.round(pr[0]/pr[1]*100),lbl=pr[0]===0?'开始 Start':(pr[0]>=pr[1]?'复习 Review':'继续 Continue');
      h+='<div class="u-card live"><div class="u-top"><span class="u-n">第 '+u.n+' 单元<span class="en-auto"> · Unit '+u.n+'</span></span><span class="u-st">'+(pr[0]>=pr[1]?'已完成 ✓<span class="en-auto"> Done</span>':(pr[0]?'学习中<span class="en-auto"> In progress</span>':'未开始<span class="en-auto"> Not started</span>'))+'</span></div>'
        +'<div class="u-name">'+u.name+' <span class="en-auto">'+u.en+'</span></div><div class="u-ex">'+u.ex+'<span class="en-auto">'+u.exen+'</span></div>'
        +'<div class="u-prog"><div class="u-bar"><i style="width:'+pct+'%"></i></div><span>'+pr[0]+'/'+pr[1]+'</span></div>'
        +'<button type="button" class="pbtn u-go" onclick="openUnit('+u.n+')">'+lbl+' →</button></div>';}
    else if(SHOW_SOON_UNITS)h+='<div class="u-card soon" role="button" tabindex="0" onclick="unitLocked('+u.n+')"><div class="u-top"><span class="u-n">第 '+u.n+' 单元<span class="en-auto"> · Unit '+u.n+'</span></span><span class="u-st">🔒 即将推出<span class="en-auto"> Coming soon</span></span></div><div class="u-name">'+u.name+' <span class="en-auto">'+u.en+'</span></div><button type="button" class="sbtn u-go" aria-disabled="true">🔒 即将推出 Coming soon</button></div>';
  });
  document.getElementById('home-units').innerHTML=h;}
function goHome(){dmTimers.forEach(function(t){clearTimeout(t);clearInterval(t);});dmTimers=[];homeStartLabel();show('s-home');}
// Only one unit open → skip the unit list. Returning learners jump straight into their next task.
function oneUnit(){return !SHOW_SOON_UNITS&&UNITS.filter(function(u){return u.live;}).length===1;}
function homeStarted(){return [1,2,3].some(n=>courseActivity(n))||!!S.listenProgress||Object.values(S.readAlong||{}).some(x=>x.listenProgress);}
function homeStart(){introMark();resumeSite();}
function homeStartLabel(){renderLanding();}
function goUnits(){dmTimers.forEach(function(t){clearTimeout(t);clearInterval(t);});dmTimers=[];renderHome();show('s-units');}
function openUnit(n){if(n!==1)return;goChallengeVideos();}
var toastT=null;
function toast(cn,en){var t=document.getElementById('toast');t.innerHTML=esc(cn)+'<span class="en-auto">'+esc(en)+'</span>';t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('on');},2200);}
function unitLocked(n){if(typeof guideHide==='function')guideHide();toast('尚未推出，敬请期待。','Not out yet. Stay tuned.');}
function openUnits(on){var el=document.getElementById('units-sheet');if(el)el.hidden=!on;}
document.addEventListener('DOMContentLoaded',function(){var h=document.getElementById('s-hub');if(h&&h.classList.contains('on'))document.body.classList.add('hub-on');});
try{var _h=document.getElementById('s-hub');if(_h&&_h.classList.contains('on'))document.body.classList.add('hub-on');}catch(e){}
function unlock(n){if(S.unlocked.indexOf(n)<0)S.unlocked.push(n);}
function markVideo(){if(!S.videoSeen){S.videoSeen=true;save();}}
// 看视频: watch once → guiding questions → watch again → summary. Nothing else is reachable until both viewings are done.
var watchStep=1;
function playHubDog(btn){if(btn)ollieAct(btn,'happy',850);}
function goChallengeVideos(){if(currentPage()==='s-units')catalogParent='s-units';else if(currentPage()!=='s-hub')catalogParent='s-home';renderChallengeVideoHub();show('s-video-hub');}
function openGuidedVideo(){try{openCourse(1);exitUnit();}catch(e){showErr(e);try{if(COURSE!==1){applyCourseData(1);COURSE=1;S.course=1;save();}}catch(e2){showErr(e2);}try{renderHub();}catch(e3){showErr(e3);}show('s-hub');}}
function openCourse(n){if(n!==COURSE){pathDoneSnapshot=null;HUB_OPEN={};}switchCourse(n);exitUnit();renderHub();show('s-hub');}
function showErr(e){try{var m=(e&&(e.message||e.reason&&e.reason.message))||String(e);var b=document.getElementById('err-bar');if(!b){b=document.createElement('div');b.id='err-bar';b.style.cssText='position:fixed;left:12px;right:12px;top:12px;z-index:9999;background:#7A1F1F;color:#fff;font:12px/1.4 sans-serif;padding:10px 12px;border-radius:12px;box-shadow:0 6px 20px rgba(0,0,0,.25)';b.onclick=function(){b.remove();};document.body.appendChild(b);}
  b.textContent='出错了，请截图发给老师（点这里关闭）：'+m+(e&&e.stack?' | '+String(e.stack).split('\n').slice(0,2).join(' '):'');}catch(x){}}
window.addEventListener('error',function(ev){showErr(ev.error||ev.message);});
function goWatch(){
  setLvBadge(0);
  watchStep=S.videoSeen?3:(S.watchStep||1);
  show('s-l1');renderWatch();
}
function watchNext(n,review,skipped){
  watchStep=n;
  if(!review&&n<3){S.watchStep=n;save();}
  if(n===3){S.watchStep=3;markVideo();renderL1MenuIfOpen();}
  renderWatch();window.scrollTo(0,0);hbRefresh();
  if(n===2&&!review)guideSay('think','带着问题再看一遍，也可以跳过。','Watch again with these questions, or skip.',7000);
  if(n===3&&!review)guideSay('happy',skipped?'好的！读一读简介，然后可以开始做题了。':'又看了一遍，很棒！读一读简介，然后可以开始做题了。',skipped?'OK! Read the summary, then you can start the tasks.':'Nice, you watched it again! Read the summary, then you can start the tasks.',6000);
}
function renderL1MenuIfOpen(){if(document.getElementById('s-l1menu').classList.contains('on'))renderL1Menu();}
function renderWatch(){
  for(var i=1;i<=3;i++)document.getElementById('watch-'+i).style.display=(i===watchStep)?'block':'none';
  var lbl=['第一遍 · First viewing','再看一遍（可选） · Watch again (optional)','简介 · Summary'];
  document.getElementById('watch-steps').innerHTML=lbl.map(function(t,i){return '<span class="ws'+(i+1<watchStep?' done':i+1===watchStep?' cur':'')+'">'+(i+1<watchStep?'✓ ':(i+1)+' ')+t+'</span>';}).join('<span class="ws-line"></span>');
  // while watching, hide the way out to other tasks
  var hb=document.getElementById('home-btn');
  if(hb)hb.style.visibility='visible';
}
function stagingDone(){return S.stageCorrect!==null&&S.stageCorrect!==undefined;}
// Lesson 3 opens only when ALL Lesson 2 tasks are done
function l1Missing(){var m=[];if(!S.videoSeen)m.push('看视频');if(!S.quizDone)m.push('理解题');if(!stagingDone())m.push('视频结构');if(!modesDone())m.push('它是怎么出现的');return m;}
function l1Complete(){return l1Missing().length===0;}
var NAV_STACK=[],NAV_BACK=false;
// Back goes UP, not through history: tab pages (学习 / 练习 / 我的) have no back button;
// every other page goes back to the tab you came from. The phone's back gesture does the same.
var NAV_NAME={'s-discover':'发现','s-home':'首页','s-units':'学习单元','s-video-hub':'课程目录','s-hub':'任务列表','s-prac':'练习','s-report':'我的'};
var NAV_ROOTS={'s-discover':'发现','s-hub':'学习','s-prac':'练习','s-report':'我的'},NAV_ROOT=(function(){try{return sessionStorage.getItem('navcsm-root')||'s-hub';}catch(e){return 's-hub';}})();
function navParent(id){
  if(id==='s-home')return null;
  if(id==='s-video-hub')return catalogParent;
  if(id==='s-hub')return 's-video-hub';
  if(id==='s-weekly'||id==='s-chall'||id==='s-video')return discoveryParent;
  if(id==='s-vocab'||id==='s-paste'||((id==='s-games'||id==='s-cards')&&NAV_ROOT==='s-prac'))return 's-prac';
  if(NAV_ROOTS[id]||id==='s-units')return 's-home';
  return 's-hub';
}
function goRoot(r){if(r==='s-discover')goDiscover(true);else if(r==='s-prac')goPrac();else if(r==='s-report')showReport();else if(r==='s-home')goHome();else if(r==='s-units')goUnits();else if(r==='s-video-hub')goChallengeVideos();else backToHub();}
function navUp(){var cur=(document.querySelector('.screen.on')||{}).id,p=navParent(cur);if(p)goRoot(p);}
function navArm(id){try{if(!NAV_ROOTS[id]&&id!=='s-home'&&!(history.state&&history.state.sub))history.pushState({sub:1},'');}catch(e){}}
function navSave(){try{var v=curView();if(v)sessionStorage.setItem('navcsm-view',JSON.stringify(v));sessionStorage.setItem('navcsm-root',NAV_ROOT);}catch(e){}}
function show(id){
  if(UNIT_SCR[id])enterUnit();else if(UNIT_MODE&&(SCR_KEY[id]||id==='s-video'))exitUnit();
  if(Study&&Study.isOpen())Study.close();
  var prevScr=(document.querySelector('.screen.on')||{}).id;
  routeChanged(prevScr,id);
  if(prevScr==='s-home'&&id!=='s-home')introMark();
  if(id!=='s-games'&&typeof gmStop==='function')gmStop();
  if(typeof shStop==='function')shStop();
  if(prevScr!==id&&typeof logEv==='function')logEv('open',id);
  if(!NAV_BACK&&prevScr&&prevScr!==id){if(id==='s-hub'||id==='s-home'||id==='s-units')NAV_STACK=[];else{NAV_STACK.push(prevScr);if(NAV_STACK.length>30)NAV_STACK.shift();}}
  document.querySelectorAll('.screen').forEach(function(s){s.classList.remove('on')});
  document.getElementById(id).classList.add('on');if(typeof olGuideScarf==='function'){olGuideScarf();setTimeout(olPeek,50);}setTimeout(enBtnCheck,0);
  if(typeof pgSet==='function'&&pgEls(id).length&&(!NAV_BACK||PG[id]==null))pgSet(id,(S.pg&&S.pg[id])||0);   // resume on the page the learner left
  if(id!=='s-home'&&typeof armHistory==='function')armHistory();
  if(id==='s-home'||id==='s-video-hub')NAV_ROOT='s-hub';else if(NAV_ROOTS[id])NAV_ROOT=id;navArm(id);setTimeout(navSave,0);
  var hb=document.getElementById('home-btn'),par=navParent(id);hb.style.visibility=(id==='s-home')?'hidden':'visible';document.querySelector('.topbar').classList.toggle('on-hub',id==='s-hub'||id==='s-home'||id==='s-units');document.querySelector('.topbar').classList.toggle('on-home',id==='s-home');
  var hbl=(typeof L1_SCREENS!=='undefined'&&L1_SCREENS.indexOf(id)>=0)?'← Lesson 2 任务':(typeof POST_SCREENS!=='undefined'&&POST_SCREENS.indexOf(id)>=0)?'← Lesson 3 任务':(typeof L2_SCREENS!=='undefined'&&L2_SCREENS.indexOf(id)>=0)?'← Lesson 4 任务':'返回关卡 Home';
  document.body.classList.toggle('hub-on',id==='s-hub');hbl=NAV_NAME[par]||'学习';hb.querySelector('.hb-lbl').textContent=hbl;setTimeout(function(){if(typeof hbRefresh==='function')hbRefresh();},0);hb.setAttribute('aria-label','返回 '+hbl.replace(/^←\s*/,''));
  if(typeof updateTabbar==='function')updateTabbar(id);
  if(!NAV_BACK&&typeof histPush==='function')setTimeout(histPush,0);
  if(id==='s-hub'&&pathCuePending)setTimeout(showPathCue,40);
  window.scrollTo(0,0);
  if(typeof guideScreen==='function')guideScreen(id);
  if(typeof maybeTour==='function'){maybeTour(id);scheduleWrap();closeVocab();}
}
function updateFans(){document.getElementById('fancount').textContent=S.fans;}

// ── LEVEL MENUS ──────────────────────────────────────────────
var L1_SCREENS=['s-l1','s-quiz','s-staging','s-staging-summary','s-modes'];
var L2_SCREENS=['s-l2','s-likes','s-write','s-reply','s-write-summary','s-peer'];  // commenting = Lesson 4
var POST_SCREENS=['s-postintro','s-post'];
function taskItem(n,title,en,desc,status,done,act){
  return '<button type="button" class="task-item'+(done?' task-done':'')+'" onclick="'+act+'">'
    +'<span class="task-num">'+(done?'✓':n)+'</span>'
    +'<span class="task-body"><span class="task-title">'+title+' <span class="dim-en">'+en+'</span></span><span class="task-desc">'+desc+'</span></span>'
    +'<span class="task-status'+(done?' ok':'')+'">'+status+'</span></button>';
}
function renderL1Menu(){
  var qd=!!S.quizDone, sd=S.stageCorrect!==null&&S.stageCorrect!==undefined;
  var miss=l1Missing();
  document.getElementById('l1-lock-note').innerHTML=miss.length
    ?'<div class="lock-note" data-en="Finish every Lesson 2 task to unlock Lesson 3. Still to do: '+escAttr(miss.join(', '))+'">完成 Lesson 2 的全部任务才能解锁 Lesson 3。还差：<strong>'+esc(miss.join('、'))+'</strong></div>'
    :'<div class="lock-note done" data-en="All of Lesson 2 is done, Lesson 3 is unlocked!">Lesson 2 全部完成，Lesson 3 已解锁！</div>';
  if(!miss.length&&!S.l1Done){unlock(2);S.l1Done=true;save();}
  document.getElementById('l1-tasks').innerHTML=
    taskItem(1,'看视频与简介','Watch the video','看视频（可以带着问题再看一遍），再读简介',S.videoSeen?'已看':(S.watchStep===2?'看了一遍':'未开始'),!!S.videoSeen,"tJump('l1')")
   +((S.videoSeen||TEACHER)
     ?taskItem(2,'理解题','Comprehension quiz','5 道选择题',qd?'已完成 '+S.qScore+'/5':'未开始',qd,"tJump('quiz')")
      +taskItem(3,'视频结构','Video structure','把视频片段和六个阶段配对',sd?'已完成 '+S.stageCorrect+'/'+stageData.length:'未开始',sd,"tJump('staging')")
      +taskItem(4,'它是怎么出现的','How does it appear?','是有人说的，屏幕上的字，还是画面里的动作？',modesDone()?'已完成':'未开始',modesDone(),"tJump('modes')")
     :'<div class="task-locked">'+'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>'
      +'<span data-ins="1" data-en="Watch the video first, and the other tasks will open.">先看视频，其他任务就会打开。</span></div>');
}
function renderL2Menu(){
  var names=['语言能力','外貌造型','家庭氛围'],h='';
  for(var i=0;i<3;i++){var d=S.dmDone&&S.dmDone[i];
    h+=taskItem(i+1,'弹幕第 '+(i+1)+' 轮','Danmu round '+(i+1),'找出评价「'+names[i]+'」的评论',d?'已完成':'未开始',d,"tJump('dm"+i+"')");}
  h+=taskItem(4,'为什么最火','Why so many likes?','想一想点赞最多的评论为什么受欢迎',S.likeGuess?'已完成':'未开始',!!S.likeGuess,"tJump('likes')");
  h+=taskItem(5,'写评论','Write a comment','用中文（也可以加表情、图片）写一条评论',S.commentChecked?'已完成':'未开始',!!S.commentChecked,"tJump('write')");
  h+=taskItem(6,'评论区与回复','Comment section &amp; reply','回复一条评论，并提交给老师',S.reply?'已完成':'未开始',!!S.reply,"tJump('reply')");
  h+=taskItem(7,'给同学的帖子写评论','Comment on classmates\' posts','去班级墙，给两位同学的视频笔记写评论',S.peerDone?'已完成':'未开始',!!S.peerDone,"tJump('peer')");
  document.getElementById('l2-tasks').innerHTML=h;
}
function showLevelMenu(n){
  dmTimers.forEach(function(t){clearTimeout(t);clearInterval(t);});dmTimers=[];
  if(!TEACHER||true){backToHub();return;}
  document.getElementById('lvbadge').textContent=n===1?'理解 Understand':n===2?'发帖 Post':'评论 Comment';
  if(n===1){if(!S.videoSeen&&!TEACHER){goWatch();return;}renderL1Menu();show('s-l1menu');}
  else if(n===2){renderPostMenu();show('s-postmenu');}
  else{renderL2Menu();show('s-l2menu');}
}
var REENTER={
  's-plan':goPlan,'s-cmp':goCmp,'s-aud':goAud,'s-choices':goChoices,'s-quiz':startQuiz,
  's-prac':function(){goPrac();},'s-video-hub':function(){goChallengeVideos();},'s-video':function(){if(vdCur){renderVideo();show('s-video');}else goChallengeVideos();},'s-weekly':function(){if(wkCur){renderWeekly();show('s-weekly');}else goWeekly();},'s-chall':function(){goChall();},'s-paste':function(){goPaste();},'s-script':function(){goScript();},'s-cards':function(){goCards();},'s-games':function(){goGames();},'s-l1':function(){goWatch();},'s-staging':function(){goStaging();},'s-staging-summary':function(){showStagingSummary();},'s-modes':function(){goModes();},
  's-l2':function(){tJump('dm'+(S.dmRound||0));},'s-likes':function(){goLikes();},'s-write':function(){goWriteComment();},
  's-write-summary':function(){showWriteSummary();},'s-reply':function(){goReply();},'s-postintro':function(){goPostIntro();},
  's-post':function(){goPost();},'s-peer':function(){goPeer();},'s-vocab':function(){goVocab();},'s-report':function(){showReport();}};
// Steps inside one screen (watch steps, quiz questions, danmu rounds): back goes to the previous step first.
// ── PAGES inside a screen (one idea per page) ──────────────
var PG={};
function pgEls(id){return document.querySelectorAll('#'+id+' > .pg');}
function pgSet(id,i){setTimeout(olTipScanSoon,0);var els=pgEls(id);if(!els.length)return;i=Math.max(0,Math.min(i,els.length-1));PG[id]=i;if(!S.pg)S.pg={};if(S.pg[id]!==i){S.pg[id]=i;save();}
  els.forEach(function(e,k){e.classList.toggle('pg-on',k===i);});
  var d=document.querySelector('#'+id+' > .pg-dots');if(d){var n=+d.getAttribute('data-n')||els.length,h='';
    for(var k=0;k<n;k++)h+='<span class="'+(k===i?'on':(k<i?'done':''))+'"></span>';d.innerHTML=h+'<b>'+Math.min(i+1,n)+' / '+n+'</b>';}
  window.scrollTo(0,0);if(id==='s-staging'&&typeof drawLines==='function')setTimeout(function(){drawLines();},30);
  if(typeof hbRefresh==='function')hbRefresh();if(typeof armHistory==='function')armHistory();if(i>0&&typeof maybeTour==='function')maybeTour(id);}
function pgNext(){var id=(document.querySelector('.screen.on')||{}).id;pgSet(id,(PG[id]||0)+1);}
function innerBackTarget(cur){
  if(cur&&PG[cur]>0&&pgEls(cur).length)return function(){pgSet(cur,PG[cur]-1);};
  if(cur==='s-l1'&&watchStep>1)return function(){watchNext(watchStep-1,true);};
  if(cur==='s-script'&&rdPage>0)return function(){rdGo(rdPage-1);};
  if(cur==='s-video'&&vdStep>0)return function(){vdGo(vdStep-1);};
  if(cur==='s-quiz'&&S.qIdx>0&&S.qPick&&S.qPick[S.qIdx-1]!=null)return function(){S.qIdx--;reviewQ();window.scrollTo(0,0);};
  if(cur==='s-l2'){var done=document.getElementById('dm-done').style.display==='block';var r=done?2:(S.dmRound||0)-1;
    if(r>=0)return function(){NAV_BACK=true;tJump('dm'+r);NAV_BACK=false;};}
  return null;
}
// Back from the first page of a task = the previous task (end of it), following the learning path.
function pgLast(id){pgSet(id,pgEls(id).length-1);}
var PREV_TASK={
  's-script':function(){goChallengeVideos();},
  's-cards':function(){goScript();},
  's-games':function(){goCards();},
  's-quiz':function(){goGames();},
  's-staging':function(){if(quizAllAnswered()){S.quizDone=true;S.qIdx=Qs.length;show('s-quiz');showQuizSummary();}else{S.quizDone=false;startQuiz();}},
  's-staging-summary':function(){goStaging();pgLast('s-staging');},
  's-modes':function(){showStagingSummary();},
  's-postintro':function(){goModes();},
  's-post':function(){goPostIntro();pgLast('s-postintro');},
  's-l2':function(){goPost();pgLast('s-post');},
  's-likes':function(){tJump('dm2');showDanmuDone();},
  's-write':function(){goLikes();if(S.likeGuess){whyDone=true;renderWhy();document.getElementById('why-btn').style.display='none';document.getElementById('likes-after').style.display='block';}},
  's-reply':function(){var cc=S.commentChecked;goWriteComment();S.commentChecked=cc;pgSet('s-write',1);},
  's-peer':function(){goWriteComment();pgLast('s-write');},
  's-write-summary':function(){goPeer();}
};
function prevTaskTarget(cur){
  if(!PREV_TASK[cur])return null;
  if(cur==='s-l2'&&(S.dmRound||0)>0)return null;   // inner danmu rounds handle themselves
  return function(){NAV_BACK=true;try{PREV_TASK[cur]();}finally{NAV_BACK=false;}};
}
function hbRefresh(){}
// Back: every view gets its own browser-history entry, so the phone's back button, Safari's edge swipe
// and our back button all step through the same list, one view at a time.
function armHistory(){}
try{if('scrollRestoration' in history)history.scrollRestoration='manual';}catch(e){}
window.addEventListener('popstate',function(){
  if(Study.isOpen()){Study.back();navArm((document.querySelector('.screen.on')||{}).id);return;}
  closeVocab();var pp=document.getElementById('pop');if(pp&&!pp.hidden)popHide();var ws=document.getElementById('wb-sheet');if(ws)ws.hidden=true;
  dmTimers.forEach(function(t){clearTimeout(t);clearInterval(t);});dmTimers=[];
  var cur=(document.querySelector('.screen.on')||{}).id;if(cur==='s-cards'&&prRound){quitRound();}if(cur==='s-games'&&typeof gm!=='undefined'&&gm){gmQuit();}
  NAV_BACK=true;try{navUp();}finally{NAV_BACK=false;}window.scrollTo(0,0);});
window.addEventListener('pagehide',function(){navSave();});
// Installed app (no browser swipe of its own): swipe right from the left edge to go back.
(function(){var standalone=(window.navigator.standalone===true)||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches);
  if(!standalone)return;var sx=0,sy=0,st=0,ok=false;
  document.addEventListener('touchstart',function(e){var t=e.touches[0];ok=t.clientX<30;sx=t.clientX;sy=t.clientY;st=Date.now();},{passive:true});
  document.addEventListener('touchend',function(e){if(!ok)return;ok=false;var t=e.changedTouches[0],dx=t.clientX-sx,dy=Math.abs(t.clientY-sy);
    if(dx>70&&dy<60&&Date.now()-st<800)homeBtnClick();},{passive:true});
})();
// Back always returns to the view you saw before (screen + page inside it), whatever it was.
var HIST=[],histHold=0,histIdx=-1;
function curView(){var id=(document.querySelector('.screen.on')||{}).id;if(!id)return null;var sub='';
  try{if(pgEls(id).length)sub=PG[id]||0;
  else if(id==='s-script')sub=rdPage;
  else if(id==='s-video'&&vdCur)sub=vdCur.id+':'+vdStep;
  else if(id==='s-l1')sub=watchStep;
  else if(id==='s-weekly'&&wkCur)sub=wkCur.id;
  else if(id==='s-quiz')sub=S.qIdx||0;
  else if(id==='s-l2'){var dd=document.getElementById('dm-done');sub=(S.dmRound||0)+(dd&&dd.style.display==='block'?'d':'');}}catch(e){}
  return {id:id,sub:String(sub)};}
function histPush(){return;if(NAV_BACK||Date.now()<histHold)return;if(histIdx<0){histInit();return;}var v=curView();if(!v)return;var t=HIST[histIdx];
  if(t&&t.id===v.id&&t.sub===v.sub)return;
  HIST=HIST.slice(0,histIdx+1);HIST.push(v);histIdx=HIST.length-1;
  try{if(histIdx===0)history.replaceState({nv:0,v:v},'');else history.pushState({nv:histIdx,v:v},'');}catch(e){}}
// record the first screen as soon as the app is up, so it is the first step back
function histInit(){if(histIdx>=0)return;histIdx=0;  // reload: come back to the page you were on
  var done=false;try{var v=JSON.parse(sessionStorage.getItem('navcsm-view')||'null');if(v&&v.id&&v.id!=='s-home'&&document.getElementById(v.id)){restoreView(v);done=true;}}catch(e){}
  if(!done)renderLanding();}
// first visit: show the intro (home) page; after that, open straight to the current lesson page
function introSeen(){try{if(localStorage.getItem('navcsm-intro'))return true;}catch(e){}return !!(S&&((S.visit&&Object.keys(S.visit).length)||S.xp));}
function introMark(){try{localStorage.setItem('navcsm-intro','1');}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',histInit);else setTimeout(histInit,0);
function restoreView(v){NAV_BACK=true;try{var id=v.id,sub=v.sub;
  if(id==='s-video'){var p=sub.split(':'),vv=vidList().filter(function(x){return x.id===p[0];})[0];if(vv){vdCur=vv;vdStep=+p[1]||0;renderVideo();show('s-video');}else backToHub();}
  else if(id==='s-weekly'){var w=WEEKLY.filter(function(x){return x.id===sub;})[0];if(w){wkCur=w;renderWeekly();show('s-weekly');}else goWeekly();}
  else if(id==='s-discover')goDiscover(true);else if(id==='s-hub'){if(S.projectActive)openUnitProject();else backToHub();}else if(id==='s-home')goHome();else if(id==='s-units')goUnits();
  else if(REENTER[id])REENTER[id]();else show(id);
  if(id==='s-l1'&&sub!==''&&+sub!==watchStep)watchNext(+sub,true);
  else if(id==='s-quiz'){var q=+sub;if(S.qPick&&S.qPick[q]!=null){S.qIdx=q;reviewQ();}}
  else if(id==='s-l2'){tJump('dm'+(parseInt(sub,10)||0));if(/d/.test(sub))showDanmuDone();}
  else if(pgEls(id).length&&sub!=='')pgSet(id,+sub);
  }finally{NAV_BACK=false;}}
function homeBtnClick(){
  if(Study.isOpen()){Study.back();return;}
  dmTimers.forEach(function(t){clearTimeout(t);clearInterval(t);});dmTimers=[];
  var vp=document.getElementById('vpop');if(vp&&!vp.hidden){closeVocab();return;}
  var pp=document.getElementById('pop');if(pp&&!pp.hidden){popHide();return;}
  var cur=(document.querySelector('.screen.on')||{}).id;
  if(cur==='s-cards'&&prRound){quitRound();return;}
  if(cur==='s-games'&&typeof gm!=='undefined'&&gm){gmQuit();return;}
  navUp();
}
document.addEventListener('click',function(){setTimeout(histPush,80);},true);

function startLevel(n){
  if(S.unlocked.indexOf(n)<0)return;
  var labels=['','理解 Understand','发帖 Post','评论 Comment'];
  document.getElementById('lvbadge').textContent=labels[n];
  showLevelMenu(n);
}


// ── LESSON 1: SCRIPT + WORD CARDS ─────────────────────────────
var SCRIPT=[{"n": 1, "sp": "铁蛋", "spe": "Tyler", "zh": "大家好", "en": "Hi everyone", "act": "地点：家里", "acte": "Location: at home"}, {"n": 2, "sp": "铁蛋", "spe": "Tyler", "zh": "我是在中国待了17年的", "en": "I am the one who has stayed in China for 17 years"}, {"n": 3, "sp": "铁蛋", "spe": "Tyler", "zh": "老内铁蛋。", "en": "Laonei Tiedan."}, {"n": 4, "sp": "铁蛋", "spe": "Tyler", "zh": "你们留言都说我中文太溜了", "en": "You all said in your comments that my Chinese is too fluent"}, {"n": 5, "sp": "铁蛋", "spe": "Tyler", "zh": "说话跟本地大爷大妈似的。", "en": "that I talk like the local old men and women."}, {"n": 6, "sp": "铁蛋", "spe": "Tyler", "zh": "你今年多大了？", "en": "How old are you this year?", "act": "地点换到市场里的小饭馆，他在跟别的客人聊天", "acte": "Location changes to a small restaurant in a local market; he is chatting with another customer"}, {"n": 7, "sp": "铁蛋", "spe": "Tyler", "zh": "有老婆吗？", "en": "Do you have a wife?"}, {"n": 8, "sp": "铁蛋", "spe": "Tyler", "zh": "你一个月赚多少钱儿？", "en": "How much money do you earn a month?"}, {"n": 9, "sp": "铁蛋", "spe": "Tyler", "zh": "不看我这一头黄毛", "en": "If you don't look at my head of blond hair", "act": "回到家里。捋自己的头发", "acte": "Back at home. He strokes his own hair"}, {"n": 10, "sp": "铁蛋", "spe": "Tyler", "zh": "根本听不出来我是个老外", "en": "you can't tell at all that I'm a foreigner", "act": "手指指向屏幕外的观众", "acte": "points at the viewers off screen"}, {"n": 11, "sp": "铁蛋", "spe": "Tyler", "zh": "行，今天我就把这黄毛整黑。", "en": "OK, today I'll make this blond hair black.", "act": "手指来回点屏幕外的观众", "acte": "jabs his finger at the viewers off screen"}, {"n": 12, "sp": "铁蛋", "spe": "Tyler", "zh": "看看你们到底骗没骗我。", "en": "to see whether you lied to me or not.", "act": "站起来准备开始", "acte": "stands up, ready to start"}, {"n": 13, "sp": "铁蛋", "spe": "Tyler", "zh": "小助手上线。", "en": "The little assistant is online.", "act": "妻子出镜", "acte": "his wife appears on camera"}, {"n": 14, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "来啦！", "en": "Coming!", "act": "非常激动，声音很高", "acte": "very excited, high voice"}, {"n": 15, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "准备好了吗？", "en": "Ready?"}, {"n": 16, "sp": "铁蛋", "spe": "Tyler", "zh": "我等了十七年这事。", "en": "I've waited seventeen years for this."}, {"n": 17, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "你等了十七年", "en": "You've waited seventeen years"}, {"n": 18, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "我等这一刻也等好久了！", "en": "I've waited a long time for this moment too!"}, {"n": 19, "sp": "铁蛋", "spe": "Tyler", "zh": "真凉。", "en": "So cold.", "act": "老婆往他头发上抹东西，他冷得大叫", "acte": "his wife puts something on his hair; he screams from the cold"}, {"n": 20, "sp": "铁蛋", "spe": "Tyler", "zh": "扎头皮。", "en": "It stings the scalp.", "act": "冷得大叫", "acte": "screams from the cold"}, {"n": 21, "sp": "铁蛋", "spe": "Tyler", "zh": "真凉。", "en": "So cold.", "act": "冷得大叫", "acte": "screams from the cold"}, {"n": 22, "sp": "铁蛋", "spe": "Tyler", "zh": "挺帅的", "en": "Pretty handsome.", "act": "转头给观众看，笑", "acte": "turns his head to show the viewers, laughs"}, {"n": 23, "sp": "铁蛋", "spe": "Tyler", "zh": "不一样了哈。", "en": "You look different.", "act": "换了一个镜头，不是连着的", "acte": "another shot, not continuous"}, {"n": 24, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "是不是", "en": "Right?", "act": "语调上扬，停顿", "acte": "rising tone, pause"}, {"n": 25, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "还是黑色比较有立体感？", "en": "Black still looks more three-dimensional?", "act": "镜头转向老婆", "acte": "the camera turns to his wife"}, {"n": 26, "sp": "铁蛋", "spe": "Tyler", "zh": "是的。", "en": "Yes."}, {"n": 27, "sp": "铁蛋", "spe": "Tyler", "zh": "辛苦了老婆。", "en": "Thanks for your hard work, wife.", "act": "老婆把他的眉毛画黑了，他对着镜头做鬼脸", "acte": "his wife has made his eyebrows black; he pulls a face at the camera"}, {"n": 28, "sp": "铁蛋", "spe": "Tyler", "zh": "好认真工作。", "en": "Working so seriously."}, {"n": 29, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "给钱吗？", "en": "Will you pay me?"}, {"n": 30, "sp": "铁蛋", "spe": "Tyler", "zh": "我的钱都在你那。", "en": "All my money is with you."}, {"n": 31, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "你也有点零花。", "en": "You also have a little pocket money."}, {"n": 32, "sp": "铁蛋", "spe": "Tyler", "zh": "你看", "en": "Look", "act": "眼神转向观众，停顿", "acte": "he looks at the viewers, pause"}, {"n": 33, "sp": "铁蛋", "spe": "Tyler", "zh": "文化上也是", "en": "It's cultural too", "act": "停顿", "acte": "pause"}, {"n": 34, "sp": "铁蛋", "spe": "Tyler", "zh": "妻管严呐！", "en": "Henpecked husband!"}, {"n": 35, "sp": "铁蛋", "spe": "Tyler", "zh": "挺好的。", "en": "Pretty good.", "act": "老婆停下来了，他以为弄完了", "acte": "his wife stops, and he thinks it's finished"}, {"n": 36, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "还没完事儿呢。", "en": "It's not finished yet."}, {"n": 37, "sp": "铁蛋", "spe": "Tyler", "zh": "啊？", "en": "Huh?"}, {"n": 38, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "隐形眼镜", "en": "Contact lenses"}, {"n": 39, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "办事办全套。", "en": "If you do something, do the whole set."}, {"n": 40, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "往前看别跑。", "en": "Look forward, don't move away.", "act": "老婆想给他戴隐形眼镜", "acte": "his wife is trying to put the contact lenses in his eyes"}, {"n": 41, "sp": "花字", "spe": "On-screen text", "zh": "眼皮咬合力堪比鳄鱼", "en": "Eyelid bite force rivals a crocodile's", "act": "背景音「你过来啊！」，老婆在笑，屏幕上弹出这行字", "acte": "background voice: “Come here!”, his wife laughs, and this text pops up on screen"}, {"n": 42, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "你别使劲闭", "en": "Don't squeeze them shut so hard"}, {"n": 43, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "我越给你扒你越……", "en": "The more I pull them open, the more you…"}, {"n": 44, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "睁睁睁往下看。", "en": "Open, open, open, look down."}, {"n": 45, "sp": "铁蛋", "spe": "Tyler", "zh": "天哪。", "en": "Oh my gosh.", "orig": "Oh my gosh.", "act": "画面突然变成黑白漫画风，停顿，背景音「救命，救命」。他说英文，没有字幕", "acte": "the picture suddenly turns into a black-and-white comic, pause, background voice “Help, help”. He speaks English, with no caption"}, {"n": 46, "sp": "铁蛋", "spe": "Tyler", "zh": "这不可能。", "en": "That's impossible.", "orig": "That's impossible.", "act": "说的是英文，字幕是中文", "acte": "said in English, with a Chinese caption"}, {"n": 47, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "觉得你这把要成功了，", "en": "I think you'll succeed this time,", "act": "他自己戴隐形眼镜，从背后拍镜子里的他", "acte": "he puts the lens in himself; filmed from behind, in the mirror"}, {"n": 48, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "别闭别闭", "en": "Don't close, don't close", "act": "他戴进去了，老婆提醒他", "acte": "he gets it in; his wife reminds him"}, {"n": 49, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "wow good job！", "en": "wow, good job!", "act": "镜头转过来，正着拍他", "acte": "the camera turns to film him from the front"}, {"n": 50, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "咱看看两只眼睛的区别。", "en": "Let's look at the difference between the two eyes.", "act": "镜头放大到两只眼睛", "acte": "the camera zooms in on the two eyes"}, {"n": 51, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "哇～", "en": "Wow~"}, {"n": 52, "sp": "铁蛋", "spe": "Tyler", "zh": "好！我们走！", "en": "OK! Let's go!", "orig": "OK! Let's go!", "act": "地点换到小区外面，他戴上了口罩", "acte": "location changes to outside in the neighbourhood; he has put on a mask"}, {"n": 53, "sp": "铁蛋", "spe": "Tyler", "zh": "孩子们来了。", "en": "Here come the kids."}, {"n": 54, "sp": "铁蛋", "spe": "Tyler", "zh": "这小小小姑娘真好看呐！", "en": "This tiny little girl is really pretty!", "act": "跟孩子们说话", "acte": "talking to his children"}, {"n": 55, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "谁？", "en": "Who?"}, {"n": 56, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "谁说你俩好看？", "en": "Who said you two are pretty?", "act": "老婆凑近女儿，拉着她的手", "acte": "his wife leans in to the daughter and holds her hand"}, {"n": 57, "sp": "女儿", "spe": "his daughter", "zh": "爸爸！", "en": "Daddy!"}, {"n": 58, "sp": "儿子", "spe": "his son", "zh": "你谁啊你？", "en": "Who are you?"}, {"n": 59, "sp": "铁蛋", "spe": "Tyler", "zh": "你怎么知道是我？", "en": "How do you know it's me?", "orig": "How do you know is me?", "act": "说英文，有中文字幕", "acte": "in English, with a Chinese caption"}, {"n": 60, "sp": "铁蛋", "spe": "Tyler", "zh": "现在不像中国人吗？", "en": "I don't look Chinese now?", "orig": "Don't like Chinese right now?"}, {"n": 61, "sp": "儿子", "spe": "his son", "zh": "不像。", "en": "No.", "orig": "No, you don't."}, {"n": 62, "sp": "儿子", "spe": "his son", "zh": "更像美国人。", "en": "More like an American.", "orig": "More American."}, {"n": 63, "sp": "铁蛋", "spe": "Tyler", "zh": "你喜欢这个头发，还是原来的？", "en": "Do you like this hair, or the original one?", "orig": "You like this hair or another one?"}, {"n": 64, "sp": "儿子", "spe": "his son", "zh": "原来的。", "en": "The original one.", "orig": "Another hair."}, {"n": 65, "sp": "铁蛋", "spe": "Tyler", "zh": "原来的头发更好。好吧，哈哈哈。", "en": "The original hair is better. Okay, hahaha.", "orig": "Another hair better. Okay. hhhhhh", "act": "老婆在笑", "acte": "his wife laughs"}, {"n": 66, "sp": "儿子", "spe": "his son", "zh": "你能把它洗掉吗？", "en": "Could you wash it out?", "orig": "Could you wash it up?"}, {"n": 67, "sp": "铁蛋", "spe": "Tyler", "zh": "好，我会洗掉的。", "en": "Yeah, I will wash it out.", "orig": "Yeah, I will wash it."}, {"n": 68, "sp": "儿子", "spe": "his son", "zh": "你看起来像个傻乎乎的美国人。", "en": "You look like a silly American.", "orig": "You looks like a stupid American."}, {"n": 69, "sp": "女儿", "spe": "his daughter", "zh": "爸爸！爸爸！", "en": "Daddy! Daddy!", "orig": "Daddy! Daddy!", "act": "哥哥跟爸爸说话的时候，女儿也想跟爸爸说话", "acte": "while her brother talks to him, the daughter wants to talk to Daddy too"}, {"n": 70, "sp": "儿子", "spe": "his son", "zh": "我本来在后面没看到脸，", "en": "I was behind and didn't see your face at first,"}, {"n": 71, "sp": "儿子", "spe": "his son", "zh": "还寻思什么", "en": "and I was wondering what"}, {"n": 72, "sp": "儿子", "spe": "his son", "zh": "有什么别的外国人。", "en": "other foreigner there was."}, {"n": 73, "sp": "铁蛋", "spe": "Tyler", "zh": "大婶，那个8路车站在哪你知道吗？", "en": "Auntie, do you know where the No. 8 bus stop is?", "act": "去见丈母娘，朝她走过去", "acte": "going to meet his mother-in-law; he walks towards her"}, {"n": 74, "sp": "丈母娘", "spe": "his mother-in-law", "zh": "哈哈哈哈哈……", "en": "Hahahahaha…", "act": "她本来想回答，后来认出了他，笑了起来", "acte": "she was going to answer, then recognised him and started laughing"}, {"n": 75, "sp": "铁蛋", "spe": "Tyler", "zh": "这附近有没有买菜的？", "en": "Is there a place to buy groceries near here?"}, {"n": 76, "sp": "铁蛋", "spe": "Tyler", "zh": "在哪买菜？", "en": "Where can I buy groceries?"}, {"n": 77, "sp": "铁蛋", "spe": "Tyler", "zh": "告诉我", "en": "Tell me"}, {"n": 78, "sp": "铁蛋", "spe": "Tyler", "zh": "我想买点菜。", "en": "I want to buy some groceries."}, {"n": 79, "sp": "丈母娘", "spe": "his mother-in-law", "zh": "我不认识你。", "en": "I don't know you."}, {"n": 80, "sp": "丈母娘", "spe": "his mother-in-law", "zh": "哈哈哈哈哈。我在老远觉着是。", "en": "Hahahaha. From far away I thought it was you."}, {"n": 81, "sp": "丈母娘", "spe": "his mother-in-law", "zh": "这么越往这走越感觉像。", "en": "The closer I came, the more it felt like you."}, {"n": 82, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "我看俺妈这样", "en": "I'm watching my mom like this", "act": "身体往前倾", "acte": "leans her body forward"}, {"n": 83, "sp": "铁蛋", "spe": "Tyler", "zh": "更像中国人了？", "en": "Look more like a Chinese person now?"}, {"n": 84, "sp": "丈母娘", "spe": "his mother-in-law", "zh": "戴眼镜挺像的。", "en": "With glasses you look quite like one."}, {"n": 85, "sp": "铁蛋", "spe": "Tyler", "zh": "是不是？", "en": "Right?"}, {"n": 86, "sp": "儿子", "spe": "his son", "zh": "这脸型就是太白了。", "en": "This face shape is just too white."}, {"n": 87, "sp": "铁蛋", "spe": "Tyler", "zh": "对。", "en": "Right."}, {"n": 88, "sp": "铁蛋", "spe": "Tyler", "zh": "俏白俏白的！", "en": "So white, so white!"}, {"n": 89, "sp": "花字", "spe": "On-screen text", "zh": "伪装失败", "en": "Disguise failed", "act": "屏幕上弹出四个字", "acte": "four characters pop up on screen"}];
var SC_STAGES=[["打招呼", "Greeting", 1, 3], ["动机", "Motivation", 4, 10], ["挑战设定", "Challenge set-up", 11, 12], ["准备", "Preparation", 13, 51], ["挑战过程", "Challenge process", 52, 88], ["结果", "Result", 89, 89]];
var L1_WORDS=[["待", "dāi", "to stay", 2], ["溜", "liù", "fluent, smooth (informal)", 4], ["本地", "běndì", "local", 5], ["大爷大妈", "dàye dàmā", "old folks (local uncles and aunties)", 5], ["赚", "zhuàn", "to earn", 8], ["老外", "lǎowài", "foreigner (informal)", 10], ["黄毛", "huáng máo", "blond hair (informal)", 9], ["根本", "gēnběn", "at all (with a negative)", 10], ["整黑", "zhěng hēi", "to make it black (informal)", 11], ["到底", "dàodǐ", "on earth; after all", 12], ["骗", "piàn", "to fool; to lie to", 12], ["小助手", "xiǎo zhùshǒu", "little helper; assistant", 13], ["上线", "shàngxiàn", "to go online; to show up", 13], ["帅", "shuài", "handsome", 22], ["立体感", "lìtǐgǎn", "a well-defined, three-dimensional look", 25], ["辛苦了", "xīnkǔ le", "thanks for your hard work", 27], ["零花", "línghuā", "pocket money", 31], ["妻管严", "qīguǎnyán", "henpecked (joking)", 34], ["隐形眼镜", "yǐnxíng yǎnjìng", "contact lenses", 38], ["全套", "quántào", "the whole set", 39], ["使劲", "shǐjìn", "to use force; hard", 42], ["睁", "zhēng", "to open (the eyes)", 44], ["区别", "qūbié", "difference", 50], ["寻思", "xúnsi", "to think; to wonder (informal)", 71], ["大婶", "dàshěn", "auntie; ma'am", 73], ["买菜", "mǎi cài", "to buy groceries", 75], ["认识", "rènshi", "to know (a person); to recognise", 79], ["脸型", "liǎnxíng", "face shape", 86], ["伪装", "wěizhuāng", "disguise", 89], ["失败", "shībài", "to fail; failure", 89], ["俏白", "qiàobái", "fair-skinned, nicely pale (joking about himself)", 88]];
var L1_PATS=[["你们留言都说……", "You all said in the comments…", 4, ["你们留言都说"]], ["跟……似的", "just like …", 5, ["跟", "似的"]], ["根本……不……", "not … at all", 10, ["根本", "不出来"]], ["把……整黑", "dye … black (把 + thing + verb)", 11, ["把", "整黑"]], ["看看……到底……没……", "see whether … or not", 12, ["看看", "到底", "没"]], ["挺……的", "pretty …; quite …", 22, ["挺", "的"]], ["还是……比较……", "… is better after all", 25, ["还是", "比较"]], ["办事办全套", "if you do it, do the whole thing", 39, ["办事办全套"]], ["越……越……", "the more … the more …", 81, ["越", "越"]], ["觉得……要……了", "I think … is about to …", 47, ["觉得", "要", "了"]], ["更……了", "more … now", 83, ["更", "了"]], ["就是太……了", "just too …", 86, ["就是太", "了"]]];
function scLine(n){return guideFor(COURSE).at(n);}
function rdExample(n,term){return guideFor(COURSE).at(n,term);}
// mark key words (orange) and the pattern pieces of each pattern's example line (underline)
function scMarkup(n,zh){
  var marks=new Array(zh.length).fill('');
  var R0=srs();
  L1_WORDS.forEach(function(w,wi){var c=(R0[KP+'w'+wi]&&R0[KP+'w'+wi].b>=1)?'kw ok':'kw',i=zh.indexOf(w[0]);while(i>=0){for(var k=0;k<w[0].length;k++)marks[i+k]=marks[i+k]||c;i=zh.indexOf(w[0],i+w[0].length);}});
  L1_PATS.forEach(function(pt,pi){if(rdExample(pt[2],pt[3][0]).n!==n)return;var ok=R0[KP+'p'+pi]&&R0[KP+'p'+pi].b>=1,from=0;pt[3].forEach(function(f){var i=zh.indexOf(f,from);if(i<0)return;for(var k=0;k<f.length;k++)marks[i+k]=(marks[i+k]?marks[i+k]+' ':'')+(ok?'kp kpok':'kp');from=i+f.length;});});
  var h='',cur=null,buf='';
  for(var i=0;i<zh.length;i++){if(marks[i]!==cur){if(buf)h+=cur?'<span class="'+cur+'">'+esc(buf)+'</span>':esc(buf);buf='';cur=marks[i];}buf+=zh[i];}
  if(buf)h+=cur?'<span class="'+cur+'">'+esc(buf)+'</span>':esc(buf);
  return h;
}
var RD_PAGES=[[1,3],[4,10],[11,15],[16,21],[22,26],[27,34],[35,41],[42,51],[52,58],[59,69],[70,78],[79,89]];
var RD_AV={'铁蛋':['铁','#D86B40'],'铁蛋的老婆':['妻','#BC96A0'],'女儿':['女','#DE8460'],'儿子':['儿','#5B939C'],'丈母娘':['丈','#498336']};
var RD_SPE={'铁蛋':'Tyler','铁蛋的老婆':'Tyler\'s wife','女儿':'his daughter','儿子':'his son','丈母娘':'his mother-in-law'};
var rdPage=0,rdShown=1,rdPicked={};
function rdLines(p){
  var g=guideFor(COURSE),bounds=g.ranges[p];
  return g.rows.slice(bounds[0]-1,bounds[1]);
}
function rdFollow(p,idx){
  var g=guideFor(COURSE),last=S.rdDone==null?-1:S.rdDone;
  rdPage=p;S.rdPage=p;
  rdShown=p<=last?99:Math.min(rdLines(p).length,Math.max(1,idx-g.ranges[p][0]+1));
  rdRender();save();
}
function rdCheck(){
  rdRender();
  requestAnimationFrame(function(){
    var q=document.querySelector('#rd-foot .rd-quiz');
    if(q)q.scrollIntoView({block:'center',behavior:'smooth'});
  });
}
function rememberReading(L){
  listeningState(COURSE).listenProgress=L.n;
  Study.resumeLabel();save();
}
function rdAuto(){return S.rdAuto!==false;}
function goScript(){
  setLvBadge(0);
  var g=guideFor(COURSE),pos=g.at(+listeningState(COURSE).listenProgress);
  var page=pos?g.pageOf(pos.idx):Math.max(0,Math.min(S.rdPage||0,RD_PAGES.length-1));
  rdFollow(page,pos?pos.idx:g.ranges[page][0]);
  Study.resumeLabel();show('s-script');renderHub();Study.open();
}
function rdBubble(L,isNew){
  var explain='<button class="rd-explain" type="button" onclick="Study.explain('+L.n+')" aria-label="逐句讲解 Explain">讲解</button>';
  var acts='<div class="rd-acts">'+explain+'<button type="button" class="sc-btn" aria-label="听 Listen" onclick="scSay('+L.n+')">🔊</button><button type="button" class="sc-btn en" onclick="scEn('+L.n+')">EN</button>'+(shOK()?'<button type="button" class="sc-btn sh-btn" id="sh-'+L.n+'" aria-label="跟读 Repeat after" onclick="shRec('+L.n+')">🎤</button>':'')+'</div><div class="sh-box" id="shb-'+L.n+'"></div>';
  if(L.sp==='字幕'||L.sp==='花字')return '<div class="rd-sys'+(isNew?' rd-in':'')+'" id="sc-'+L.n+'"><div class="rd-sp">'+esc(L.sp+' '+L.spe)+'</div><div class="sc-zh">'+scMarkup(L.n,L.zh)+'</div><div class="sc-en">'+esc(L.en)+'</div>'+acts+'</div>';
  var av=RD_AV[L.sp]||[L.sp.charAt(0),'#8C735F'],me=L.sp===MAIN_SP;
  return '<div class="rd-msg'+(me?' me':'')+(isNew?' rd-in':'')+'" id="sc-'+L.n+'"><span class="rd-av" style="background:'+av[1]+'" aria-hidden="true">'+av[0]+'</span><div class="rd-bub"><div class="rd-sp">'+esc(L.sp)+' <i>'+esc(L.spe)+'</i></div>'
    +(L.orig?'<div class="sc-orig">英文原话 Said in English: '+esc(L.orig)+'</div>':'')
    +'<div class="sc-zh">'+scMarkup(L.n,L.zh)+'</div>'+(L.act?'<div class="sc-act">（'+esc(L.act)+'）</div>':'')+'<div class="sc-en">'+esc(L.en)+(L.acte?' <i>('+esc(L.acte)+')</i>':'')+'</div>'+acts+'</div></div>';
}
function rdRender(anim){
  var foot=document.getElementById('rd-foot');
  foot.innerHTML='<h3>第 '+(rdPage+1)+' 段 · 本段小测</h3>'+rdQuizHtml(rdPage,rdPage===RD_PAGES.length-1);
  addEnToggles(foot);
  scheduleWrap();
}
function rdMore(){var lines=rdLines(rdPage);rdShown=Math.min(rdShown+1,lines.length);rdRender(true);
  var L=lines[rdShown-1];rememberReading(L);if(rdAuto())speak(L.zh);
  setTimeout(function(){var f=document.getElementById('rd-foot');if(f&&f.scrollIntoView)f.scrollIntoView({block:'end',behavior:'smooth'});},30);}
function rdShowAll(){rdShown=99;rdRender();}
function rdSetAutoBtn(){var b=document.getElementById('rd-auto-btn');if(!b)return;var on=rdAuto();b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');b.textContent=on?'🔊 自动朗读 Auto-read':'🔇 自动朗读 Auto-read';}
function rdToggleAuto(){S.rdAuto=!rdAuto();save();rdSetAutoBtn();}
function rdPick3(arr,avoid,k,p){var o=arr.filter(function(x){return avoid.indexOf(x)<0;}),out=[];for(var i=0;i<o.length&&out.length<k;i++){var x=o[(p*7+i*5)%o.length];if(out.indexOf(x)<0)out.push(x);}return out;}
function rdQ(p){
  var r=RD_PAGES[p],lines=rdLines(p),ws=[],ps=[],q;
  L1_WORDS.forEach(function(w,i){if(w[3]>=r[0]&&w[3]<=r[1])ws.push(i);});
  L1_PATS.forEach(function(x,i){if(x[2]>=r[0]&&x[2]<=r[1])ps.push(i);});
  if((p%3===2||!ws.length)&&ps.length){var P=L1_PATS[ps[0]];
    q={k:KP+'p'+ps[0],say:rdExample(P[2],P[3][0]).zh,q:'「'+P[0]+'」是什么意思？',qen:'What does this pattern mean?',right:P[1],wrong:rdPick3(L1_PATS.map(function(x){return x[1];}),[P[1]],2,p),line:P[2]};}
  else if(ws.length){var wi=ws[p%ws.length],W=L1_WORDS[wi],L=rdExample(W[3],W[0]);
    if(p%2===1&&L.zh.replace(W[0],'').length>=5&&L.zh.includes(W[0])&&L.zh.indexOf(W[0])===L.zh.lastIndexOf(W[0]))q={k:KP+'w'+wi,say:W[0],q:L.zh.replace(W[0],'＿＿'),qen:'Which word fills the gap? ('+L.en+')',right:W[0],wrong:rdPick3(L1_WORDS.map(function(x){return x[0];}),[W[0]],2,p),line:W[3]};
    else q={k:KP+'w'+wi,say:W[0],q:'「'+W[0]+'」在这里是什么意思？',qen:'What does 「'+W[0]+'」 mean here?',right:W[2],wrong:rdPick3(L1_WORDS.map(function(x){return x[2];}),[W[2]],2,p),line:W[3]};}
  else{var c=lines.filter(function(L){return RD_SPE[L.sp]&&L.zh.length>=5;}),L2=c[p%c.length];
    var nm=function(sp){return sp+' '+RD_SPE[sp];};
    q={say:L2.zh,q:'谁说的：「'+L2.zh+'」',qen:'Who said this? ('+L2.en+')',right:nm(L2.sp),wrong:rdPick3(Object.keys(RD_SPE).map(nm),[nm(L2.sp)],2,p),line:L2.n};}
  var at=p%3,opts=q.wrong.slice();opts.splice(at,0,q.right);q.opts=opts;q.ans=at;return q;
}
function rdQuizHtml(p,last){
  var q=rdQ(p),pk=rdPicked[p],answered=pk!=null,h='<div class="rd-quiz"><div class="rd-qk">⚡ 小测验 <span>Quick check</span></div>'
    +'<div class="rd-q" data-en="'+escAttr(q.qen)+'">'+esc(q.q)+'</div><div class="rd-opts">';
  q.opts.forEach(function(o,i){h+='<button type="button" class="rd-opt'+(answered?(i===q.ans?' ok':(i===pk?' no':' dim')):'')+'"'+(answered?' disabled':'')+' onclick="rdPick('+p+','+i+')">'+esc(o)+'</button>';});
  h+='</div>';
  if(answered){h+='<div class="rd-fb '+(pk===q.ans?'ok':'no')+'">'+(pk===q.ans?'🎉 答对了！ <span>Correct!</span>':'💡 答案 <span>Answer</span>：'+esc(q.opts[q.ans]))+'</div>';
    h+=last?'<button type="button" class="pbtn" onclick="rdFinish()">🎉 听读完成，练单词 <span>Practise words</span> →</button>'
           :'<button type="button" class="pbtn" onclick="rdGo('+(p+1)+')">下一段 <span>Next part</span> →</button>';}
  else h+='<button type="button" class="rd-skip" onclick="rdPick('+p+',-1)">跳过 Skip</button>';
  return h+'</div>';
}
function rdPick(p,i){if(rdPicked[p]!=null)return;rdPicked[p]=i;var q=rdQ(p);
  if(i===q.ans){if(typeof fxJudge==='function')fxJudge(true);var d=prToday();d.xp+=5;S.xp=(S.xp||0)+5;speak(q.say);}
  else{if(i>=0&&typeof fxJudge==='function')fxJudge(false);if(q.k){S.mist=S.mist||{};S.mist[q.k]=Date.now();}}
  S.rdDone=Math.max(S.rdDone==null?-1:S.rdDone,p);prBumpStreak();logEv('read',p);save();rdRender();
  setTimeout(function(){var f=document.getElementById('rd-foot');if(f&&f.scrollIntoView)f.scrollIntoView({block:'end',behavior:'smooth'});},30);}
function rdGo(p){shStop();p=Math.max(0,Math.min(p,RD_PAGES.length-1));rdPage=p;S.rdPage=p;rememberReading(rdLines(p)[0]);
  rdShown=p<=(S.rdDone==null?-1:S.rdDone)?99:1;rdRender();window.scrollTo(0,0);
  Study.open(rdLines(p)[0].n);hbRefresh();}
function rdFinish(){S.scriptSeen=true;save();renderHub();goCards();}
function scSay(n){var L=scLine(n);if(L){rememberReading(L);speak(L.zh);}}
function scEn(n){var e=document.getElementById('sc-'+n);if(e)e.classList.toggle('en-on');}
function toggleScriptEn(force){var sc=document.getElementById('s-script');var on=force===undefined?!sc.classList.contains('full-en'):force;sc.classList.toggle('full-en',on);var b=document.getElementById('sc-en-btn');b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');}
var scPlayTok=0;
function playScript(){
  var b=document.getElementById('sc-play-btn');
  if(b.classList.contains('on')){scPlayTok++;b.classList.remove('on');b.textContent='▶ 全部朗读 Play all';document.querySelectorAll('.sc-line.playing').forEach(function(x){x.classList.remove('playing');});try{if(audCur)audCur.pause();}catch(e){}return;}
  b.classList.add('on');b.textContent='⏸ 停止 Stop';var tok=++scPlayTok,i=0;
  (function next(){
    document.querySelectorAll('.sc-line.playing').forEach(function(x){x.classList.remove('playing');});
    if(tok!==scPlayTok)return;
    var scriptForClass=guideFor(COURSE).rows;if(i>=scriptForClass.length){b.classList.remove('on');b.textContent='▶ 全部朗读 Play all';return;}
    var L=scriptForClass[i++],el=document.getElementById('sc-'+L.n);
    if(el){el.classList.add('playing');el.scrollIntoView({block:'center',behavior:'smooth'});}
    speak(L.zh);
    var wait=900+L.zh.length*230;
    setTimeout(function(){waitAudio(tok,next);},wait);
  })();
}
function waitAudio(tok,cb){if(tok!==scPlayTok)return;if(audCur&&!audCur.paused&&!audCur.ended){setTimeout(function(){waitAudio(tok,cb);},200);return;}cb();}


// Spaced repetition on the Ebbinghaus forgetting curve: 9 review stops (box 1–9).
// Right on the first try → next stop; wrong → back two stops (at least stop 1). Past the 7-day stop = mastered.
var PR_INT=[0,5*60e3,30*60e3,12*36e5,864e5,2*864e5,4*864e5,7*864e5,15*864e5,30*864e5];
var PR_MAX=9,PR_MASTER=7;
var PR_STOPS=['5 分钟','30 分钟','12 小时','1 天','2 天','4 天','7 天','15 天','30 天'],PR_STOPS_EN=['5 min','30 min','12 h','1 day','2 days','4 days','7 days','15 days','30 days'];
function prDaily(){return S.prDaily||10;}
function prSrsMigrate(){if(S.srsV===2)return;var map={1:2,2:4,3:5,4:7,5:8},r=S.srs||{};Object.keys(r).forEach(function(k){if(r[k]&&r[k].b)r[k].b=map[r[k].b]||r[k].b;});S.srsV=2;}
function prWhen(t){var d=t-Date.now();if(d<=0)return '现在 now';var m=Math.round(d/6e4);if(m<60)return m+' 分钟后 in '+m+' min';var h=Math.round(d/36e5);if(h<24)return h+' 小时后 in '+h+' h';var dd=Math.round(d/864e5);return dd+' 天后 in '+dd+' d';}
function prNextDue(items){var r=srs(),t=0;items.forEach(function(x){var c=r[x.k];if(c&&c.b>=1&&c.due>Date.now()&&(!t||c.due<t))t=c.due;});return t;}
var prDeck='tyler',prRound=null;
function prItems(){
  var out=[];
  [1,2,3].forEach(function(n){var W,Pt,kp=n===1?'':'c'+n;
    if(n===1){W=C1?C1.L1_WORDS:L1_WORDS;Pt=C1?C1.L1_PATS:L1_PATS;}else{if(!COURSES[n])return;W=COURSES[n].words;Pt=COURSES[n].pats;}
    var ex=function(ln,term){if(n===COURSE)return null;var L=guideFor(n).at(ln,term);return L?{zh:L.zh,en:L.en,plain:1}:null;};
    W.forEach(function(w,i){out.push({k:kp+'w'+i,t:'w',core:n,zh:w[0],py:w[1],en:w[2],line:n===COURSE?w[3]:0,ex:ex(w[3],w[0])});});
    Pt.forEach(function(p,i){out.push({k:kp+'p'+i,t:'p',core:n,zh:p[0],py:'',en:p[1],line:n===COURSE?p[2]:0,ex:ex(p[2],p[3][0]),frags:p[3]});});});
  vidItems().forEach(function(x){if(!out.some(function(y){return y.zh===x.zh;}))out.push(x);});
  (window.SITE_WORDS||[]).forEach(function(w,i){out.push({k:'pw'+i,t:'s',zh:w[0],py:w[1],en:w[2],line:0});});
  vocabSaved().forEach(function(w){if(out.some(function(x){return x.zh===w;}))return;var e=getEntry(w);if(e)out.push({k:'v:'+w,t:'v',zh:w,py:e.py,en:e.en,line:0});});
  return out;
}
function prMistakes(){var m=S.mist||{};return prItems().filter(function(x){return m[x.k];});}
function prDeckItems(){var a=prItems();if(prDeck==='v')return Study.deck(a);if(prDeck==='m')return prMistakes();if(prDeck==='tyler')return a.filter(function(x){return x.core===1;});if(prDeck.indexOf('core')===0){var cn=+prDeck.slice(4);return a.filter(function(x){return x.core===cn;});}if(prDeck.indexOf('vid:')===0){var id=prDeck.slice(4);return a.filter(function(x){return x.vid===id;});}if(prDeck==='plat')return a.filter(function(x){return x.t==='s';});return a.filter(function(x){return prDeck==='all'?(x.t!=='v'&&x.t!=='s'):prDeck===x.t;});}
function srs(){return S.srs||(S.srs={});}
function todayStr(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function prToday(){if(!S.prDay||S.prDay.d!==todayStr())S.prDay={d:todayStr(),xp:0,nNew:0,nRev:0};return S.prDay;}
function dayStr(off){var d=new Date(Date.now()-off*864e5);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function prFreeze(){return S.freeze==null?1:S.freeze;}
function prStreak(){var st=S.prStreak;if(!st)return 0;if(st.d===dayStr(0)||st.d===dayStr(1))return st.n;if(st.d===dayStr(2)&&prFreeze()>0)return st.n;return 0;}
function prBumpStreak(){var st=S.prStreak||{d:'',n:0},t=dayStr(0);if(st.d===t)return;
  if(st.d===dayStr(1))st.n++;
  else if(st.d===dayStr(2)&&prFreeze()>0){S.freeze=prFreeze()-1;st.n++;setTimeout(function(){toast('🧊 用了一次连续保护，连续天数保住了！','Used one streak protection; your streak is saved!');},400);}
  else st.n=1;
  st.d=t;S.prStreak=st;S.prBest=Math.max(S.prBest||0,st.n);if(st.n%7===0&&prFreeze()<2)S.freeze=prFreeze()+1;}
function prLearnedCount(){var n=0,r=srs();prItems().forEach(function(x){if(x.t!=='v'&&r[x.k]&&r[x.k].b>=1)n++;});return n;}
function prDueList(items){var r=srs(),now=Date.now();return items.filter(function(x){return r[x.k]&&r[x.k].b>=1&&r[x.k].due<=now;}).sort(function(a,b){return r[a.k].due-r[b.k].due;});}
function goCards(){
  setLvBadge(0);
  prHome();show('s-cards');
}
// Each video post is a word book; students pick which one to study.
function prDecks(){var decks=[['tyler','我的新形象有没有很惊艳','铁蛋儿 Tyler',0]],nm=prMistakes().length;[2,3].forEach(function(n){if(COURSES[n])decks.push(['core'+n,COURSES[n].title,COURSES[n].creator,n-1]);});
  vidList().forEach(function(v,i){if(v.words&&v.words.length)decks.push(['vid:'+v.id,v.title||('练习视频 '+(i+1)),v.creator||('Practice video '+(i+1)),i+1]);});
  if(decks.length>1)decks.push(['all','全部视频','All videos',-1]);
  decks.push(['plat','小红书常用词','Xiaohongshu platform words',-4]);
  if(vocabSaved().length)decks.push(['v','我的生词','My words',-2]);
  if(nm)decks.push(['m','错题本','Mistakes',-3]);return decks;}
var BOOK_C=[['#9F5E25','#F8ECE1'],['#3F666C','#E8F0F1'],['#436139','#E7EFE4'],['#8C5A66','#F6EFEA'],['#CA5C31','#F6EFEA']];
function bookColor(d){return d[3]>=0?BOOK_C[d[3]%BOOK_C.length]:d[3]===-1?['#5B3615','#F6E7DA']:d[3]===-2?['#436139','#E7EFE4']:d[3]===-4?['#3F666C','#E8F0F1']:['#CA5C31','#F6EFEA'];}
function bookCover(d,big){var c=bookColor(d)[0],icn=d[3]===-2?'search':d[3]===-3?'cards':d[3]===-4?'cloud':d[3]===-1?'window':'film';
  return '<div class="wb-cover'+(big?'':' sm')+'" style="background:'+c+'">'+(d[3]>=0?'<span class="wb-ct">'+esc(d[1])+'</span><span class="wb-cb">'+ico('play',14)+(d[3]===0?'视频 1':'视频 '+(d[3]+1))+'</span>':ico(icn,big?26:22,1.7)+'<small>'+esc(d[1])+'</small>')+'</div>';}
function deckStats(items){var r=srs(),now=Date.now(),o={tot:items.length,learning:0,mastered:0,fresh:0,due:0};
  items.forEach(function(x){var c=r[x.k];if(!c||!c.b)o.fresh++;else{if(c.b>=PR_MASTER)o.mastered++;else o.learning++;if(c.due<=now)o.due++;}});return o;}
var WB_C={all:['#9F5E25','#F8ECE1'],w:['#9F5E25','#F8ECE1'],p:['#3F666C','#E8F0F1'],v:['#436139','#E7EFE4'],m:['#CA5C31','#F6EFEA']};
function prHome(){
  document.getElementById('pr-play').hidden=true;document.getElementById('pr-end').hidden=true;document.getElementById('pr-home').hidden=false;
  document.getElementById('wb').innerHTML=wbHtml();document.getElementById('pr-browse').hidden=true;document.getElementById('pr-finish').innerHTML='';scheduleWrap();
}
function wbHtml(noList){
  var decks=prDecks(),has=function(k){return decks.some(function(d){return d[0]===k;});};if(S.book&&has(S.book))prDeck=S.book;if(!has(prDeck))prDeck='tyler';
  var d=decks.filter(function(x){return x[0]===prDeck;})[0],items=prDeckItems(),st=deckStats(items),xp=prToday().xp,g=goalXP();
  var col=bookColor(d);
  var h='<div class="wb-today"><div class="wb-tx"><b>'+Math.min(xp,g)+'</b> / '+g+' 颗星 <span>今日目标 · Daily goal</span></div><span class="wb-streak">🔥 '+prStreak()+' 天 <i>days</i></span></div>'
    +'<div class="wb-bar"><i style="width:'+Math.min(100,Math.round(xp/g*100))+'%"></i></div>'
    +'<div class="wb-book">'+olPeekHtml()+'<div class="wb-top">'+bookCover(d,true)
    +'<div class="wb-info"><div class="wb-name"><b>'+esc(d[1])+'</b><button type="button" class="wb-change" onclick="wbPick()">更换 <span>Change</span></button></div><div class="wb-en">'+esc(d[2])+(d[3]>=0?' · '+st.tot+' 个词和句式':'')+'</div>'
    +'<div class="wb-pbar"><i style="width:'+(st.tot?Math.round(st.mastered/st.tot*100):0)+'%;background:'+col[0]+'"></i><i style="width:'+(st.tot?Math.round(st.learning/st.tot*100):0)+'%;background:'+col[0]+';opacity:.35"></i></div>'
    +'<div class="wb-cnt">学习中 '+st.learning+' · 已掌握 '+st.mastered+' · 未学 '+st.fresh+' / '+st.tot+'<span>Learning · Mastered · New</span></div></div></div>'
    +(function(){var td=prToday(),nl=prNewLeft(items),dn=td.nNew||0,goal=Math.min(prDaily(),dn+nl),left=nl+st.due,nx=prNextDue(items);
      return '<div class="wb-plan"><div class="wb-plan-h">今日计划 <span>Today\u0027s plan</span><button type="button" onclick="wbCurve()">复习计划 Review plan ›</button></div>'
      +'<div class="wb-nums"><button type="button" onclick="PhraseLab.browse(\'new\')"><b>'+nl+'</b><span>今日待学 ›<i>New today</i></span></button><button type="button" onclick="PhraseLab.browse(\'due\')"><b>'+st.due+'</b><span>待复习 ›<i>Due now</i></span></button>'
      +'<button type="button" class="pbtn wb-go'+(left?'':' done')+'" onclick="wbStart()"'+(items.length?'':' disabled')+'>'+(left?'开始学习<span>Start</span>':'今日完成 ✓<span>Extra practice</span>')+'</button></div>'
      +(!left&&nx?'<div class="wb-nexthint">下次复习 Next review：'+prWhen(nx)+'</div>':'')+'</div>';})()+'</div>'
    +(noList?'':'<div class="wb-list">'
    +'<button type="button" onclick="browseCards()">'+ico('book',20)+'<span>单词列表 <i>Word list</i></span><em>›</em></button>'
    +'<button type="button" onclick="wbStats()">'+ico('steps',20)+'<span>进度统计 <i>Progress</i></span><em>›</em></button>'+'<button type="button" onclick="wbCurve()">'+ico('clock',20)+'<span>复习计划 <i>Review plan</i></span><em>›</em></button>'
    +'<button type="button" onclick="wbSettings()">'+ico('tiles',20)+'<span>学习设置 <i>Settings</i></span><em>'+(prStyle()==='card'?'卡片 Cards':'测验 Quiz')+' ›</em></button></div>');
  return h;
}
function wbOpen(h){document.getElementById('wb-panel').innerHTML='<div class="wb-grab"></div>'+h;document.getElementById('wb-sheet').hidden=false;}
function wbClose(){document.getElementById('wb-sheet').hidden=true;}
function wbPick(){var old=prDeck,cur=prDeck;
  var h='<div class="wb-ph">选择词书 <span>Choose a video to study</span></div><div class="wb-shelf">'+prDecks().map(function(d){prDeck=d[0];var st=deckStats(prDeckItems());prDeck=old;
    var pct=st.tot?Math.round((st.mastered+st.learning)/st.tot*100):0;
    return '<button type="button" class="wb-bk'+(d[0]===cur?' on':'')+'" onclick="wbChoose(\''+d[0]+'\')">'+bookCover(d,false)+'<b>'+esc(d[1])+'</b><span>'+esc(d[2])+'</span><div class="wb-pbar"><i style="width:'+pct+'%;background:'+bookColor(d)[0]+'"></i></div><em>'+st.tot+' 个 · 已学 '+pct+'%</em></button>';}).join('')+'</div>';
  wbOpen(h);}
function wbChoose(k){prDeck=k;S.book=k;save();wbClose();wbRefresh();}
function wbRefresh(){var c=(document.querySelector('.screen.on')||{}).id;if(c==='s-prac')renderPrac();else prHome();}
function wbStart(scope){var c=(document.querySelector('.screen.on')||{}).id;if(c!=='s-cards'){setLvBadge(0);prHome();show('s-cards');}startRound(scope);}
function wbStats(){var days=[],mx=1;for(var i=6;i>=0;i--){var dt=new Date(Date.now()-i*864e5),k=ymd(dt),h=(S.hist||{})[k]||{xp:0,w:0};days.push([['日','一','二','三','四','五','六'][dt.getDay()],h.xp||0,h.w||0]);mx=Math.max(mx,h.xp||0);}
  var all=deckStats(prItems().filter(function(x){return x.t!=='v';}));
  wbOpen('<div class="wb-ph">进度统计 <span>Progress</span></div><div class="wb-chart">'+days.map(function(d){return '<div><i style="height:'+Math.max(4,Math.round(d[1]/mx*90))+'px"></i><b>'+d[1]+'</b><span>'+d[0]+'</span></div>';}).join('')+'</div><div class="wb-cap">最近 7 天获得的星星 · Stars earned in the last 7 days</div>'
    +'<div class="wb-sum"><div><b>'+all.mastered+'</b><span>已掌握 Mastered</span></div><div><b>'+all.learning+'</b><span>学习中 Learning</span></div><div><b>'+all.fresh+'</b><span>未学 New</span></div><div><b>'+(S.prBest||0)+'</b><span>最长连续 Best streak</span></div></div>');}
function wbCurve(){var items=prDeckItems(),r=srs(),now=Date.now(),fc=[];
  for(var i=0;i<7;i++){var st=new Date();st.setHours(0,0,0,0);var t0=st.getTime()+i*864e5,t1=t0+864e5,n=0;items.forEach(function(x){var c=r[x.k];if(c&&c.b&&((i===0&&c.due<t1)||(c.due>=t0&&c.due<t1)))n++;});fc.push(n);}
  var mx=Math.max(1,Math.max.apply(null,fc)),dn=['今天','明天','后天'];
  wbOpen('<div class="wb-ph">复习计划 <span>Review plan</span></div><div class="cv-txt">复习时间按照艾宾浩斯遗忘曲线安排。<span class="en-auto">Review times are set according to the Ebbinghaus forgetting curve.</span></div>'
    +'<div class="gm-opt-l">未来 7 天要复习的词 <span>Words to review in the next 7 days</span></div><div class="wb-chart">'+fc.map(function(n,i){var dt=new Date(now+i*864e5);return '<div><i style="height:'+Math.max(4,Math.round(n/mx*80))+'px"></i><b>'+n+'</b><span>'+(dn[i]||(dt.getMonth()+1)+'/'+dt.getDate())+'</span></div>';}).join('')+'</div>'
    +'<button type="button" class="pbtn" style="margin-top:14px" onclick="wbClose()">好 <span>Done</span></button>');}
function prStyle(){return S.prStyle||'quiz';}
function prNewPer(){return S.prNew||3;}
function goalXP(){return S.goalXP||30;}
function wbSet(k,v){S[k]=v;save();wbSettings();wbRefresh();goalTile();}
function wbSettings(){var seg=function(k,cur,opts){return '<div class="gm-seg">'+opts.map(function(o){return '<button type="button" class="'+(cur===o[0]?'on':'')+'" onclick="wbSet(\''+k+'\','+JSON.stringify(o[0]).replace(/"/g,'&quot;')+')">'+o[1]+'<span>'+o[2]+'</span></button>';}).join('')+'</div>';};
  wbOpen('<div class="wb-ph">学习设置 <span>Settings</span></div>'
    +'<div class="gm-opt-l">练习方式 <span>How to practise</span></div>'+seg('prStyle',prStyle(),[['quiz','测验','Quiz: choose, type, build'],['card','卡片','Cards: rate yourself']])
    +'<div class="gm-opt-l">每天新词 <span>New words per day</span></div>'+seg('prDaily',prDaily(),[[5,'5',''],[10,'10',''],[15,'15',''],[20,'20','']])+'<div class="gm-opt-l">每组新词 <span>New words per round</span></div>'+seg('prNew',prNewPer(),[[2,'2',''],[3,'3',''],[5,'5','']])
    +'<div class="gm-opt-l">每天要收集的星星 <span>Daily star goal</span></div>'+seg('goalXP',goalXP(),[[20,'20 颗星','轻松 Easy'],[30,'30 颗星','一般 Regular'],[50,'50 颗星','认真 Serious']])
    +'<button type="button" class="pbtn" style="margin-top:14px" onclick="wbClose()">好 <span>Done</span></button>');}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function prSortDue(list){var r=srs();return list.sort(function(a,b){return (r[a.k].b-r[b.k].b)||(r[a.k].due-r[b.k].due);});}
function prNewLeft(items){var r=srs(),fresh=items.filter(function(x){return !r[x.k]||!r[x.k].b;}).length,d=prToday();return Math.max(0,Math.min(fresh,prDaily()-(d.nNew||0)));}
function startRound(scope){
  var items=prDeckItems();if(!items.length)return;
  var show3=function(){document.getElementById('pr-home').hidden=true;document.getElementById('pr-end').hidden=true;document.getElementById('pr-play').hidden=false;prNext();};
  var mk=function(q){prRound={q:q,i:0,ok:0,tries:0,combo:0,xp:0,seen:{},wrong:{}};show3();};
  if(prDeck==='m'&&!scope){mk(shuffle(items.slice()).slice(0,10).map(function(x){return {x:x,mode:prStyle()==='card'?'flash':prMode(x,false,1)};}));return;}
  // today's plan (Ebbinghaus): everything that is due first, then today's new words
  var r=srs(),due=prSortDue(prDueList(items)).slice(0,8),newLeft=prNewLeft(items);
  if(scope==='new')due=[];if(scope==='due')newLeft=0;
  var nNew=Math.min(newLeft,prNewPer(),due.length>=6?1:due.length>=3?2:prNewPer());
  var fresh=items.filter(function(x){return !r[x.k]||!r[x.k].b;}).slice(0,nNew);
  var extra=[];
  if(scope&&!due.length&&!fresh.length){prHome();return;}
  if(!due.length&&!fresh.length){ // plan done: extra practice on the weakest words (does not move them along the curve)
    extra=items.filter(function(x){return r[x.k]&&r[x.k].b;}).sort(function(a,b){return r[a.k].b-r[b.k].b;}).slice(0,8);
    if(!extra.length)extra=shuffle(items.slice()).slice(0,6);}
  if(prStyle()==='card'){mk(shuffle(due.map(function(x){return {x:x,mode:'flash'};}).concat(extra.map(function(x){return {x:x,mode:'flash',extra:1};}))).concat(fresh.map(function(x){return {x:x,mode:'flash',isNew:1};})));return;}
  var order=shuffle(due.map(function(x){return {x:x,mode:prMode(x,false)};}).concat(extra.map(function(x){return {x:x,mode:prMode(x,false),extra:1};})));
  // each new word: the card, then one quick check. Other ways of testing come on later review days.
  fresh.forEach(function(x,i){var at=Math.min(order.length,i*3);order.splice(at,0,{x:x,mode:'intro'},{x:x,mode:prMode(x,true)});});
  mk(order);
}
var PR_TONE={a:'āáǎà',e:'ēéěè',i:'īíǐì',o:'ōóǒò',u:'ūúǔù',ü:'ǖǘǚǜ'};
function prHasTone(py){return /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(py||'');}
function prToneVariants(py){var out=[],seen={};seen[py]=1;var pos=[];
  for(var i=0;i<py.length;i++){for(var v in PR_TONE){var j=PR_TONE[v].indexOf(py[i]);if(j>=0)pos.push([i,v,j]);}}
  for(var t=0;t<40&&out.length<3&&pos.length;t++){var p=pos[Math.floor(Math.random()*pos.length)],nt=Math.floor(Math.random()*5),ch=nt===4?p[1]:PR_TONE[p[1]][nt];
    var q=py.slice(0,p[0])+ch+py.slice(p[0]+1);if(Math.random()<.35&&pos.length>1){var p2=pos[Math.floor(Math.random()*pos.length)];if(p2[0]!==p[0]){var n2=Math.floor(Math.random()*4);q=q.slice(0,p2[0])+PR_TONE[p2[1]][n2]+q.slice(p2[0]+1);}}
    if(!seen[q]){seen[q]=1;out.push(q);}}
  return out;}
// Each review tests the word from a different angle; harder angles as it moves along the curve.
function prMode(x,isNew,lvl){
  var rec=srs()[x.k],b=lvl!=null?lvl:(rec&&rec.b)||0,last=rec&&rec.lm;
  var L=lineOf(x),canBuild=L&&prChunks(L.zh,x.t==='p'?null:x.zh).length>=3,inLine=L&&L.zh.indexOf(x.zh)>=0,py=x.t!=='p'&&prHasTone(x.py);
  var n=prStrip(x.zh).length,multi=x.t!=='p'&&n>=2&&n<=6&&!/[A-Za-z0-9]/.test(x.zh),pool=prPool(x).length>=4;
  var m;
  if(x.t==='p'){m=isNew?['pat2en']:b<=2?['pat2en','en2pat']:['patcloze','en2pat',canBuild&&'build',canBuild&&'build'];}
  else if(isNew)m=['zh2en','listen','tf',py&&'py'];
  else if(b<=2)m=['zh2en','listen','listen2en','tf',py&&'py',pool&&'match4'];
  else if(b<=4)m=['en2zh',py&&'py2zh',inLine&&'cloze',py&&'py','listen2en',pool&&'match4'];
  else m=['dict',multi&&'chars',canBuild&&'build','en2zh',inLine&&'cloze'];
  m=m.filter(Boolean);if(m.length>1)m=m.filter(function(a){return a!==last;});
  return m[Math.floor(Math.random()*m.length)];
}
function prPool(x){var a=prItems().filter(function(y){return y.t===(x.t==='v'?'w':x.t)||(x.t==='w'&&y.t==='v');});if(a.length<4)a=prItems();return a;}
function prOpts(x,field){
  var pool=shuffle(prPool(x).filter(function(y){return y.k!==x.k&&y[field]!==x[field];}));
  var seen={},opts=[x[field]];seen[x[field]]=1;
  for(var i=0;i<pool.length&&opts.length<4;i++){if(!seen[pool[i][field]]){seen[pool[i][field]]=1;opts.push(pool[i][field]);}}
  return shuffle(opts);
}
function prSay(x){if(x.t==='p'){var L=lineOf(x);if(L)speak(L.zh);}else speak(x.zh);}
function blankLine(L,parts){
  var zh=L.zh,from=0,h='';
  parts.forEach(function(f){var i=zh.indexOf(f,from);if(i<0)return;h+=esc(zh.slice(from,i))+'<span class="pr-blank">'+(f.length>1?'＿＿':'＿')+'</span>';from=i+f.length;});
  return h+esc(zh.slice(from));
}
function prNext(){
  var R=prRound;if(!R)return;
  document.getElementById('pr-fill').style.width=Math.round(R.i/R.q.length*100)+'%';
  document.getElementById('pr-combo').textContent=R.combo>=2?'🔥×'+R.combo:'';
  if(R.i>=R.q.length){prEnd();return;}
  prSheetOff();var it=R.q[R.i],x=it.x,box=document.getElementById('pr-q'),h='';
  if(it.mode==='flash'){fcShow(it);return;}
  if(it.mode==='intro'){
    var L=lineOf(x);
    h='<div class="pr-new">新'+(x.t==='p'?'句式':'词')+' <span>'+(x.t==='p'?'New pattern':'New word')+'</span></div>'
     +'<div class="cd-card pr-card"><button type="button" class="cd-say" aria-label="听 Listen" onclick="prSay(prRound.q[prRound.i].x)">🔊</button>'
     +'<div class="cd-w'+(x.t==='p'?' pat':'')+'">'+esc(x.zh)+'</div>'+(x.py?'<div class="cd-py">'+esc(x.py)+'</div>':'')+'<div class="cd-en">'+esc(x.en)+'</div>'
     +(L?'<div class="cd-ex"><div class="sc-zh">'+lineMk(L)+' <button type="button" class="sc-btn" onclick="speak(lineOf(prRound.q[prRound.i].x).zh)">🔊</button></div><div class="sc-en">'+esc(L.en)+'</div></div>':'')
     +'</div><button type="button" class="pbtn" style="margin-top:14px" onclick="prRound.i++;prNext()">知道了 Got it →</button>';
    box.innerHTML=h;scheduleWrap();setTimeout(function(){prSay(x);},150);return;
  }
  var prompt='',ask='',field='',auto=false;
  if(it.mode==='listen2en'){ask='听一听，选出意思 · Listen and choose the meaning';prompt='<button type="button" class="pr-big-say" onclick="prSay(prRound.q[prRound.i].x)">🔊</button>';field='en';auto=true;}
  else if(it.mode==='py2zh'){ask='看拼音，选出汉字 · Read the pinyin, choose the word';prompt='<div class="cd-w pr-pyq">'+esc(x.py)+'</div>';field='zh';}
  else if(it.mode==='zh2en'){ask='选出意思 · Choose the meaning';prompt='<div class="cd-w">'+esc(x.zh)+'</div>';field='en';auto=true;}
  else if(it.mode==='listen'){ask='听一听，选出你听到的词 · Listen and choose the word';prompt='<button type="button" class="pr-big-say" onclick="prSay(prRound.q[prRound.i].x)">🔊</button>';field='zh';auto=true;}
  else if(it.mode==='en2zh'){ask='选出对应的中文 · Choose the Chinese';prompt='<div class="cd-en pr-en-big">'+esc(x.en)+'</div>';field='zh';}
  else if(it.mode==='cloze'){var L=lineOf(x);ask='视频里的这句话少了哪个词？ · Which word is missing from this line?';prompt='<div class="pr-line">'+blankLine(L,[x.zh])+'</div><div class="sc-en">'+esc(L.en)+'</div>';field='zh';}
  else if(it.mode==='pat2en'){ask='这个句式是什么意思？ · What does this pattern mean?';prompt='<div class="cd-w pat">'+esc(x.zh)+'</div>';field='en';}
  else if(it.mode==='patcloze'){var L2=lineOf(x);ask='视频里的这句话用了哪个句式？ · Which pattern fits this line?';prompt='<div class="pr-line">'+blankLine(L2,x.frags)+'</div><div class="sc-en">'+esc(L2.en)+'</div>';field='zh';}
  else if(it.mode==='en2pat'){ask='哪个句式是这个意思？ · Which pattern means this?';prompt='<div class="cd-en pr-en-big">'+esc(x.en)+'</div>';field='zh';}
  if(it.mode==='py'){var vs=prToneVariants(x.py);if(vs.length<2){vs=prOpts(x,'py').filter(function(o){return o!==x.py;});}
    it.field='py';it.opts=shuffle([x.py].concat(vs.slice(0,3)));
    box.innerHTML='<div class="pr-ask">选出正确的拼音和声调 · Choose the right pinyin and tones</div><div class="pr-prompt"><div class="cd-w">'+esc(x.zh)+'</div></div><div class="pr-opts">'+it.opts.map(function(o,k){return '<button type="button" class="pr-opt pr-py" onclick="prAnswer('+k+')">'+esc(o)+'</button>';}).join('')+'</div><div id="pr-fb"></div>';scheduleWrap();return;}
  if(it.mode==='tf'){var right=Math.random()<.5,cand=right?x.en:(prOpts(x,'en').filter(function(o){return o!==x.en;})[0]||x.en);if(cand===x.en)right=true;it.truth=right;
    box.innerHTML='<div class="pr-ask">这个意思对吗？ · Does it mean this?</div><div class="pr-prompt"><div class="cd-w">'+esc(x.zh)+'</div><div class="pr-tf-en">= '+esc(cand)+'</div></div>'
      +'<div class="pr-opts"><button type="button" class="pr-opt pr-tf ok-b" onclick="prTF(true)">✓ 对 <span>Yes</span></button><button type="button" class="pr-opt pr-tf no-b" onclick="prTF(false)">✗ 不对 <span>No</span></button></div><div id="pr-fb"></div>';
    scheduleWrap();setTimeout(function(){prSay(x);},200);return;}
  if(it.mode==='chars'){var tg=prStrip(x.zh),cs=tg.split(''),pool2=[];prItems().forEach(function(y){prStrip(y.zh).split('').forEach(function(c){if(tg.indexOf(c)<0&&pool2.indexOf(c)<0&&!/[A-Za-z0-9]/.test(c))pool2.push(c);});});
    it.target=tg;it.need=cs.length;it.pick=[];it.tiles=shuffle(cs.concat(shuffle(pool2).slice(0,Math.min(4,Math.max(2,cs.length)))));
    box.innerHTML='<div class="pr-ask">按顺序点出这个词的汉字 · Tap the characters in order</div><div class="pr-prompt"><div class="bd-en">'+esc(x.en)+'</div><button type="button" class="sc-btn" onclick="prSay(prRound.q[prRound.i].x)">🔊</button></div>'
      +'<div class="bd-ans" id="bd-ans"></div><div class="bd-bank" id="bd-bank"></div><button type="button" class="pbtn" id="bd-chk" disabled onclick="bdCheck()">检查 <span>Check</span></button><div id="pr-fb"></div>';
    bdRender();setTimeout(function(){prSay(x);},200);return;}
  if(it.mode==='match4'){var others=shuffle(prPool(x).filter(function(y){return y.k!==x.k&&y.en!==x.en&&y.zh!==x.zh;})),grp=[x];
    for(var oi=0;oi<others.length&&grp.length<4;oi++){if(!grp.some(function(g){return g.en===others[oi].en||g.zh===others[oi].zh;}))grp.push(others[oi]);}
    it.grp=grp;it.L=shuffle(grp.map(function(g,i){return i;}));it.R=shuffle(grp.map(function(g,i){return i;}));it.sel=-1;it.err=0;it.got={};
    box.innerHTML='<div class="pr-ask">把词和意思配对 · Match each word to its meaning</div><div class="mt4"><div class="mt4-c" id="mt4-l"></div><div class="mt4-c en" id="mt4-r"></div></div><div id="pr-fb"></div>';mt4Render();return;}
  if(it.mode==='build'){var Lb=lineOf(x);it.target=prStrip(Lb.zh);it.say=Lb.zh;it.pick=[];
    var ch=prChunks(Lb.zh,x.t==='p'?null:x.zh),sh=ch.slice();for(var t=0;t<6&&sh.join('')===ch.join('');t++)shuffle(sh);it.tiles=sh;
    box.innerHTML='<div class="pr-ask">把词块排成视频里的这句话 · Put the pieces in order</div><div class="pr-prompt"><div class="bd-en">'+esc(Lb.en)+'</div><button type="button" class="sc-btn" onclick="speak(prRound.q[prRound.i].say)">🔊</button></div>'
      +'<div class="bd-ans" id="bd-ans"></div><div class="bd-bank" id="bd-bank"></div><button type="button" class="pbtn" id="bd-chk" disabled onclick="bdCheck()">检查 <span>Check</span></button><div id="pr-fb"></div>';
    bdRender();return;}
  if(it.mode==='dict'){var Ld=lineOf(x),inL=Ld&&Ld.zh.indexOf(x.zh)>=0;it.say=inL?Ld.zh:x.zh;
    box.innerHTML='<div class="pr-ask">'+(inL?'听这句话，写出空着的词 · Listen and type the missing word':'听一听，写出这个词 · Listen and type the word')+'</div>'
      +'<div class="pr-prompt"><button type="button" class="pr-big-say" onclick="speak(prRound.q[prRound.i].say)">🔊</button>'+(inL?'<div class="pr-line" style="margin-top:10px">'+blankLine(Ld,[x.zh])+'</div>':'')+'</div>'
      +'<div class="dc-row"><input id="dc-in" class="dc-in" lang="zh-CN" autocomplete="off" autocorrect="off" placeholder="用中文打字 Type in Chinese" onkeydown="if(event.key===\'Enter\')dcCheck()"><button type="button" class="pbtn" onclick="dcCheck()">检查</button></div>'
      +'<div class="dc-more"><button type="button" onclick="this.textContent=prRound.q[prRound.i].x.py||\'—\'">💡 看拼音 Pinyin hint</button><button type="button" onclick="dcGiveUp()">不会写 Show answer</button></div><div id="pr-fb"></div>';
    setTimeout(function(){speak(it.say);},200);return;}
  var opts=prOpts(x,field);it.field=field;it.opts=opts;
  h='<div class="pr-ask">'+ask+'</div><div class="pr-prompt">'+prompt+'</div><div class="pr-opts'+(field==='en'?' en':'')+'">'
    +opts.map(function(o,k){return '<button type="button" class="pr-opt" onclick="prAnswer('+k+')">'+esc(o)+'</button>';}).join('')+'</div><div id="pr-fb"></div>';
  box.innerHTML=h;scheduleWrap();
  if(auto)setTimeout(function(){prSay(x);},200);
}
function prTF(v){var it=prRound.q[prRound.i];if(it.done)return;var ok=v===it.truth;document.querySelectorAll('.pr-tf').forEach(function(b,j){b.disabled=true;if((j===0)===it.truth)b.classList.add('ok');else if((j===0)===v)b.classList.add('no');});prResult(ok);}
function mt4Render(){var it=prRound.q[prRound.i],g=it.grp;
  document.getElementById('mt4-l').innerHTML=it.L.map(function(i){return '<button type="button" class="mt4-b'+(it.got[i]?' done':'')+(it.sel===i?' sel':'')+'"'+(it.got[i]?' disabled':'')+' onclick="mt4L('+i+')">'+esc(g[i].zh)+'</button>';}).join('');
  document.getElementById('mt4-r').innerHTML=it.R.map(function(i){return '<button type="button" class="mt4-b'+(it.got[i]?' done':'')+'"'+(it.got[i]?' disabled':'')+' onclick="mt4R('+i+',this)">'+esc(g[i].en)+'</button>';}).join('');}
function mt4L(i){var it=prRound.q[prRound.i];if(it.done)return;it.sel=i;if(hasRec(it.grp[i].zh))speak(it.grp[i].zh);mt4Render();}
function mt4R(i,el){var it=prRound.q[prRound.i];if(it.done||it.sel<0)return;
  if(i===it.sel){it.got[i]=1;it.sel=-1;mt4Render();if(Object.keys(it.got).length===it.grp.length)prResult(it.err===0);}
  else{it.err++;el.classList.add('no');if(it.sel===0||i===0){}setTimeout(function(){el.classList.remove('no');},450);if(it.err===1)fxJudge(false);}}
function prAnswer(k){
  var R=prRound,it=R.q[R.i],x=it.x;if(it.done)return;it.done=true;
  var ok=it.opts[k]===x[it.field];
  document.querySelectorAll('.pr-opt').forEach(function(b,j){b.disabled=true;if(it.opts[j]===x[it.field])b.classList.add('ok');else if(j===k)b.classList.add('no');});
  prResult(ok);
}
function prGrade(x,ok,first,it){var r=srs(),rec=r[x.k]||{b:0,due:0},b0=rec.b||0,d=prToday();
  if(it&&it.extra){if(!ok){rec.b=b0<=3?1:b0-2;rec.due=Date.now()+PR_INT[rec.b];}}
  else if(ok){if(first){rec.b=Math.min(PR_MAX,b0+1);if(b0>=1){d.nRev=(d.nRev||0)+1;}}else if(!rec.b)rec.b=1;rec.due=Date.now()+PR_INT[rec.b];}
  else{rec.b=b0<=3?1:b0-2;rec.due=Date.now()+PR_INT[rec.b];}
  if(b0<1&&rec.b>=1){d.nNew=(d.nNew||0)+1;dayLearn(x.zh);}
  if(it&&it.mode&&it.mode!=='intro')rec.lm=it.mode;rec.n=(rec.n||0)+1;r[x.k]=rec;return rec;}
function prSheet(h){prSheetOff();var d=document.createElement('div');d.className='pr-sheet';d.id='pr-sheet';d.innerHTML='<div class="ps-in">'+h+'</div>';document.body.appendChild(d);
  requestAnimationFrame(function(){d.classList.add('in');var g=document.getElementById('guide');if(g){g.style.bottom=(d.offsetHeight-6)+'px';g.style.zIndex=72;}});}
function prSheetOff(){var d=document.getElementById('pr-sheet');if(d)d.remove();var g=document.getElementById('guide');if(g){g.style.bottom='';g.style.zIndex='';}}
function prResult(ok){
  var R=prRound,it=R.q[R.i],x=it.x;it.done=true;
  var first=!R.seen[x.k],wasWrong=!!R.wrong[x.k];R.seen[x.k]=1;R.tries++;
  var mist=S.mist||(S.mist={});if(ok&&first&&!wasWrong)delete mist[x.k];else if(!ok)mist[x.k]=Date.now();
  if(ok){R.ok++;R.combo++;var g=10+(R.combo>=3?5:0);R.xp+=g;
    prGrade(x,true,first&&!wasWrong,it);fxJudge(true);if(it.say)speak(it.say);else prSay(x);
    document.getElementById('pr-fb').innerHTML='';
    save();setTimeout(function(){R.i++;prNext();},900);
  } else {R.combo=0;R.wrong[x.k]=1;prGrade(x,false,first,it);save();fxJudge(false);
    var L=lineOf(x);
    prSheet('<small>正确答案 <span>Correct answer</span></small><div class="ps-a"><b>'+esc(it.mode==='build'?lineOf(x).zh:x.zh)+'</b>'+(it.mode==='build'?'':(x.py?' <i>'+esc(x.py)+'</i>':'')+'<em>'+esc(x.en)+'</em>')+'</div>'
      +(L&&it.mode!=='build'?'<div class="ps-ex">'+lineMk(L)+'</div>':'')+'<button type="button" class="pbtn ps-go" onclick="prSheetOff();prRound.i++;prNext()">继续 <span>Continue</span></button>');
    // ask it again later in this round, from an easier angle
    var again={x:x,mode:it.mode};R.q.splice(Math.min(R.q.length,R.i+3),0,again);
    if(it.say)speak(it.say);else prSay(x);scheduleWrap();
  }
}

// flashcards: see the word in its sentence, then rate yourself (不认识 / 模糊 / 认识)
function fcShow(it){var x=it.x,L=lineOf(x),box=document.getElementById('pr-q'),r=srs()[x.k],isNew=!r||!r.b;it.rev=false;
  var ex='';if(L){var zh=L.zh,i=x.t==='p'?-1:zh.indexOf(x.zh);ex=i>=0?esc(zh.slice(0,i))+'<b class="fc-hl">'+esc(x.zh)+'</b>'+esc(zh.slice(i+x.zh.length)):esc(zh);}
  box.innerHTML='<div class="fc-card"><span class="fc-tag'+(isNew?' new':'')+'">'+(isNew?'新词 New':'复习 Review')+'</span>'
    +'<div class="fc-w'+(x.t==='p'?' pat':'')+'">'+esc(x.zh)+'</div><button type="button" class="fc-py" onclick="prSay(prRound.q[prRound.i].x)">'+ico('play',16)+' '+esc(x.py||'')+'</button>'
    +(L?'<div class="fc-ex"><div class="fc-exh">点例句听发音 <span>Tap to hear</span></div><div class="fc-zh" onclick="speak(lineOf(prRound.q[prRound.i].x).zh)">'+ex+'</div><div class="fc-en" id="fc-en">'+esc(L.en||'')+'</div></div>':'')
    +'<button type="button" class="fc-reveal" id="fc-rev" onclick="fcReveal()">点这里看释义 <span>Tap to see the meaning</span></button><div class="fc-mean" id="fc-mean">'+esc(x.en)+'</div></div>'
    +'<div class="fc-btns"><button type="button" onclick="fcRate(0)"><span class="fc-face" style="color:#CA5C31">'+ico('sad',24)+'</span>不认识<i>Don\'t know</i></button><button type="button" onclick="fcRate(1)"><span class="fc-face" style="color:#9F5E25">'+ico('meh',24)+'</span>模糊<i>Not sure</i></button><button type="button" onclick="fcRate(2)"><span class="fc-face" style="color:#436139">'+ico('happy',24)+'</span>认识<i>Know it</i></button></div>';
  setTimeout(function(){prSay(x);},150);}
function fcReveal(){var it=prRound.q[prRound.i];it.rev=true;document.getElementById('fc-mean').classList.add('on');var e=document.getElementById('fc-en');if(e)e.classList.add('on');var b=document.getElementById('fc-rev');if(b)b.style.display='none';}
function fcRate(lv){var R=prRound,it=R.q[R.i],x=it.x;if(it.done)return;it.done=true;
  var mist=S.mist||(S.mist={}),first=!R.seen[x.k]&&!R.wrong[x.k];R.seen[x.k]=1;R.tries++;
  if(lv===2){R.ok++;R.combo++;R.xp+=10;prGrade(x,true,first,it);delete mist[x.k];fxJudge(true);}
  else if(lv===1){R.combo=0;R.xp+=5;var rr=srs(),rc=rr[x.k]||{b:0};rc.b=Math.max(1,rc.b||0);rc.due=Date.now()+PR_INT[1];if(!rr[x.k]){prToday().nNew=(prToday().nNew||0)+1;dayLearn(x.zh);}rc.lm='flash';rr[x.k]=rc;R.q.splice(Math.min(R.q.length,R.i+4),0,{x:x,mode:'flash'});}
  else{R.combo=0;prGrade(x,false,first,it);mist[x.k]=Date.now();R.wrong[x.k]=1;R.q.splice(Math.min(R.q.length,R.i+3),0,{x:x,mode:'flash'});fxJudge(false);}
  save();var wait=it.rev?500:1300;if(!it.rev)fcReveal();setTimeout(function(){R.i++;prNext();},wait);}

// sentence building (tap the pieces in order)
function prStrip(t){return String(t).replace(/[\s，。！？、,.!?…～~“”"「」：:；;（）()—\-]/g,'');}
function prChunks(zh,keep){var t=prStrip(zh);if(/[A-Za-z0-9]/.test(t)||t.length<6)return [];
  var toks=[],i=0;
  while(i<t.length){if(keep&&t.substr(i,keep.length)===keep){toks.push(keep);i+=keep.length;continue;}
    var w=null;for(var L=Math.min(4,t.length-i);L>1;L--){var c=t.substr(i,L);if(keep&&c.indexOf(keep.charAt(0))>0&&t.indexOf(keep,i)>=0&&t.indexOf(keep,i)<i+L)continue;if(DICT[c]||AUD.w[c]!==undefined){w=c;break;}}
    if(!w)w=t.charAt(i);toks.push(w);i+=w.length;}
  while(toks.length>6){var bi=-1,bl=1e9;for(var j=0;j<toks.length-1;j++){if(toks[j]===keep||toks[j+1]===keep)continue;var l=toks[j].length+toks[j+1].length;if(l<bl){bl=l;bi=j;}}if(bi<0)break;toks.splice(bi,2,toks[bi]+toks[bi+1]);}
  return toks;}
function bdRender(){var it=prRound.q[prRound.i];
  document.getElementById('bd-ans').innerHTML=it.pick.length?it.pick.map(function(ti,j){return '<button type="button" class="bd-t" onclick="bdBack('+j+')">'+esc(it.tiles[ti])+'</button>';}).join(''):'';
  document.getElementById('bd-bank').innerHTML=it.tiles.map(function(w,ti){var used=it.pick.indexOf(ti)>=0;return '<button type="button" class="bd-t'+(used?' used':'')+'"'+(used?' disabled':'')+' onclick="bdPick('+ti+')">'+esc(w)+'</button>';}).join('');
  document.getElementById('bd-chk').disabled=it.pick.length!==(it.need||it.tiles.length);}
function hasRec(w){return AUD.w[w]!==undefined||AUD.t[w]!==undefined||AUD.p[w]!==undefined;}
function bdPick(ti){var it=prRound.q[prRound.i];if(it.done)return;it.pick.push(ti);if(hasRec(it.tiles[ti]))speak(it.tiles[ti]);bdRender();}
function bdBack(j){var it=prRound.q[prRound.i];if(it.done)return;it.pick.splice(j,1);bdRender();}
function bdCheck(){var it=prRound.q[prRound.i];if(it.done)return;var ok=it.pick.map(function(ti){return it.tiles[ti];}).join('')===it.target;
  document.getElementById('bd-ans').classList.add(ok?'ok':'no');document.getElementById('bd-chk').disabled=true;document.querySelectorAll('#bd-bank .bd-t,#bd-ans .bd-t').forEach(function(b){b.disabled=true;});prResult(ok);}
// dictation (type the word)
function dcCheck(){var it=prRound.q[prRound.i];if(it.done)return;var inp=document.getElementById('dc-in'),v=prStrip(inp.value);if(!v){inp.focus();return;}
  var ok=v===prStrip(it.x.zh);inp.classList.add(ok?'ok':'no');inp.disabled=true;prResult(ok);}
function dcGiveUp(){var it=prRound.q[prRound.i];if(it.done)return;var inp=document.getElementById('dc-in');inp.disabled=true;prResult(false);}
function prEnd(){
  var R=prRound;prRound=null;var d=prToday();d.xp+=R.xp;prBumpStreak();
  S.prRounds=(S.prRounds||0)+1;
  const courseNumber={tyler:1,core2:2,core3:3}[prDeck];
  if(courseNumber)creditPractice(courseNumber);
  
logEv('round',R.xp+'xp '+R.ok+'/'+R.tries);
  if(!S.xp)S.xp=0;S.xp+=R.xp;save();renderHub();
  document.getElementById('pr-play').hidden=true;var e=document.getElementById('pr-end');e.hidden=false;
  var acc=R.tries?Math.round(R.ok/R.tries*100):0;
  e.innerHTML='<div class="pr-done"><div class="pr-done-t">本组完成！ <span class="pr-sub">Round complete!</span></div>'+todayHtml()
    +'<div class="pr-stats"><div class="pr-tile"><b>+'+R.xp+'</b><span>⭐ 星星</span></div><div class="pr-tile"><b>'+acc+'%</b><span>🎯 正确率<i>Accuracy</i></span></div><div class="pr-tile"><b>'+prStreak()+'</b><span>🔥 连续天数<i>Day streak</i></span></div><div class="pr-tile"><b>'+prLearnedCount()+'/'+all.length+'</b><span>📚 已学<i>Learned</i></span></div></div>'
    +(function(){var its=prDeckItems(),nx=prNextDue(its),due=prDueList(its).length,nl=prNewLeft(its);return '<div class="pr-next">'+(due||nl?'今日计划还有 '+due+' 个复习、'+nl+' 个新词 <span>Still in today\u0027s plan: '+due+' reviews, '+nl+' new</span>':'今日计划完成！'+(nx?'下次复习 '+prWhen(nx).split(' ')[0]+' 后':'')+' <span>Today\u0027s plan is done.'+(nx?' Next review '+prWhen(nx).split(' ').slice(1).join(' '):'')+'</span>')+'</div>';})()+'<button type="button" class="pbtn" onclick="startRound()">再来一组 One more round →</button>'
    +'<button type="button" class="pbtn pbtn-dark" style="margin-top:8px" onclick="goGames()">下一步：词汇游戏 Next: word games →</button>'
    +'<button type="button" class="sbtn" style="width:100%;margin-top:8px" onclick="prHome()">返回 Back</button></div>';
  fxJudge(true);
}
function quitRound(){prSheetOff();if(prRound&&prRound.xp){var d=prToday();d.xp+=prRound.xp;save();}prRound=null;prHome();}
function browseCards(){var r=srs(),now=Date.now(),items=prDeckItems();
  wbOpen('<div class="wb-ph">单词列表 <span>Word list · '+items.length+'</span></div>'+items.map(function(x){var c=r[x.k],lv=c?c.b:0,tag=!lv?['未学','New','n']:lv>=PR_MASTER?['已掌握','Mastered','m']:['学习中','Learning','l'];
    return '<div class="lk-row"><button type="button" class="lk-say" onclick="prSay(prItems().filter(function(y){return y.k===\''+x.k+'\';})[0])">'+esc(x.zh)+'</button><div class="lk-b"><i>'+esc(x.py||'')+'</i><small>'+esc(x.en)+'</small>'+(lv?'<em class="lk-next">下次复习 '+prWhen(c.due).split(' ')[0]+(c.due<=now?'':' '+prWhen(c.due).split(' ')[1])+'</em>':'')+'</div><span class="wb-tag '+tag[2]+'">'+tag[0]+'</span></div>';}).join(''));}

// ── QUIZ ─────────────────────────────────────────────────────
function freshQuiz(){S.qIdx=0;S.qScore=0;S.qResults=[];S.qPick=[];S.qDraft=[];S.quizDone=false;save();renderQ();show('s-quiz');}
// Re-entering the quiz picks up where the learner left off.
function startQuiz(){
  var P=S.qPick||[],k=0;while(k<Qs.length&&P[k]!=null)k++;
  if(k===0){
    var draftAt=(S.qDraft||[]).findIndex(function(x){return x!=null;});
    if(draftAt>=0){S.qIdx=draftAt;renderQ();show('s-quiz');return;}
    freshQuiz();return;
  }
  S.qScore=(S.qResults||[]).filter(Boolean).length;
  if(k>=Qs.length){S.qIdx=Qs.length;show('s-quiz');showQuizSummary();return;}
  S.qIdx=k;renderQ();show('s-quiz');
}
function renderDots(){
  var d=document.getElementById('qdots');d.innerHTML='';
  for(var i=0;i<Qs.length;i++){
    var answered=!!(S.qPick&&S.qPick[i]!=null),e=document.createElement('button');
    e.type='button';e.className='qdot'+(answered?' dn':'')+(i===S.qIdx?' cu':'');
    e.setAttribute('aria-label','第 '+(i+1)+' 题'+(answered?'，已作答':'，未作答'));
    if(i===S.qIdx)e.setAttribute('aria-current','step');
    e.onclick=(function(j){return function(){quizJump(j);};})(i);d.appendChild(e);
  }
  quizUpdateNav();
}
function quizAllAnswered(){return Qs.every(function(_,i){return !!(S.qPick&&S.qPick[i]!=null);});}
function quizNextLabel(){if(S.qIdx<Qs.length-1)return '下一题 Next →';return quizAllAnswered()?'查看结果 See results →':'前往未答题 Go to unanswered →';}
function quizUpdateNav(){
  var prev=document.getElementById('q-prev'),next=document.getElementById('q-next'),pos=document.getElementById('q-position');
  if(prev)prev.disabled=S.qIdx<=0;
  if(next){
    var otherUnanswered=false;
    for(var i=0;i<Qs.length;i++)if(i!==S.qIdx&&(!S.qPick||S.qPick[i]==null)){otherUnanswered=true;break;}
    next.disabled=S.qIdx===Qs.length-1&&!quizAllAnswered()&&!otherUnanswered;
    next.textContent=S.qIdx<Qs.length-1?'下一题 ›':(quizAllAnswered()?'查看结果 ›':otherUnanswered?'找未答题 ›':'已到最后一题');
  }
  if(pos)pos.textContent='第 '+(S.qIdx+1)+' / '+Qs.length+' 题';
}
function quizStoreDraft(){if(!S.qDraft)S.qDraft=[];if(!S.qAns&&selIdx>=0){S.qDraft[S.qIdx]=selIdx;save();}}
function quizJump(i){
  if(i<0||i>=Qs.length)return;quizStoreDraft();S.qIdx=i;
  if(S.qPick&&S.qPick[i]!=null)reviewQ();else renderQ();
  hbRefresh();
}
function quizMove(dir){
  if(dir<0){if(S.qIdx>0)quizJump(S.qIdx-1);return;}
  if(S.qIdx<Qs.length-1){quizJump(S.qIdx+1);return;}
  for(var i=0;i<Qs.length;i++)if(i!==S.qIdx&&(!S.qPick||S.qPick[i]==null)){quizJump(i);return;}
  if(quizAllAnswered())showQuizSummary();
}
function quizOpenTranscript(){
  var sheet=document.getElementById('quiz-script-sheet'),list=document.getElementById('quiz-script-list');
  if(!sheet||!list)return;
  if(sheet.dataset.ready!==String(COURSE)){
    list.innerHTML=guideFor(COURSE).rows.map(function(L){return '<div class="quiz-script-line"><b>'+esc(L.sp)+' · '+esc(L.spe)+'</b><p>'+esc(L.zh)+'</p><small>'+esc(L.en)+'</small></div>';}).join('');
    sheet.dataset.ready=String(COURSE);
  }
  sheet.hidden=false;document.getElementById('quiz-script-close').focus();
}
function quizCloseTranscript(){var sheet=document.getElementById('quiz-script-sheet');if(!sheet)return;sheet.hidden=true;var b=document.querySelector('.quiz-resource[onclick="quizOpenTranscript()"]');if(b)b.focus();}
function renderQ(){
  var ctl=document.getElementById('quiz-controls');if(ctl)ctl.hidden=false;
  renderDots();S.qAns=false;var q=Qs[S.qIdx];
  var existing=S.qPick&&S.qPick[S.qIdx]!=null,draft=!existing&&S.qDraft&&S.qDraft[S.qIdx]!=null?S.qDraft[S.qIdx]:null;
  var opts=q.opts.map(function(o,i){
    return '<button class="opt'+(draft===i?' sel':'')+'" aria-pressed="'+(draft===i?'true':'false')+'" onclick="selOpt('+i+')">'
      +'<div class="opt-cn">'+o.cn+'</div>'
      +'<div class="opt-en">'+o.en+'</div></button>';
  }).join('');
  var vl=document.getElementById('quiz-video-link');if(vl)vl.href=VIDEO_URL;
  document.getElementById('qbody').innerHTML=
    '<div class="qcard"><div class="qtag">'+q.tag+'</div>'
    +'<div class="qtext">'+q.cn+'</div>'
    +'<div class="qen">'+q.en+'</div>'
    +(COURSE===1&&S.qIdx<4?'<button class="vs-source" type="button" onclick="Study.open('+[1,11,2,53][S.qIdx]+',true)">▶ 回听相关片段 <span class="en-x">Replay the passage</span></button>':'')
    +'<button type="button" class="fullen-btn" onclick="toggleFullEn()" aria-pressed="'+(fullEn?'true':'false')+'">'+(fullEn?'🌐 Hide English':'🌐 Show full English')+'</button></div>'

    +'<div class="opts">'+opts+'</div>'
    +'<div class="fb" id="fb"></div>'
    +'<button class="pbtn" id="nb" onclick="quizBtn()" '+(draft==null?'disabled':'')+'>'+(draft==null?'检查 Check':'检查 Check')+'</button>';
  document.getElementById('s-quiz').classList.toggle('full-en',fullEn);selIdx=draft==null?-1:draft;
}
var selIdx=-1,fullEn=false;try{fullEn=localStorage.getItem('navcsm-fullen')==='1';}catch(e){}
function toggleFullEn(){fullEn=!fullEn;try{localStorage.setItem('navcsm-fullen',fullEn?'1':'0');}catch(e){}
  document.getElementById('s-quiz').classList.toggle('full-en',fullEn);
  var b=document.querySelector('.fullen-btn');if(b){b.textContent=fullEn?'🌐 Hide English':'🌐 Show full English';b.setAttribute('aria-pressed',fullEn?'true':'false');}}
function selOpt(i){if(S.qAns)return;selIdx=i;if(!S.qDraft)S.qDraft=[];S.qDraft[S.qIdx]=i;document.querySelectorAll('.opt').forEach(function(b,j){b.classList.toggle('sel',j===i);b.setAttribute('aria-pressed',j===i?'true':'false');});document.getElementById('nb').disabled=false;save();}
function quizBtn(){if(!S.qAns){if(selIdx<0)return;pickOpt(document.querySelectorAll('.opt')[selIdx],selIdx);}else nextQ();}
function pickOpt(btn,i){
  if(S.qAns)return;S.qAns=true;var q=Qs[S.qIdx];var ok=!!q.opts[i].correct;if(ok)S.qScore++;
  if(!S.qResults)S.qResults=[];S.qResults[S.qIdx]=ok;if(!S.qPick)S.qPick=[];S.qPick[S.qIdx]=i;if(S.qDraft)S.qDraft[S.qIdx]=null;
  document.querySelectorAll('.opt').forEach(function(b,j){b.classList.add('dis');b.classList.remove('sel');if(q.opts[j].correct)b.classList.add('ok');else if(j===i&&!ok)b.classList.add('no');});
  var fb=document.getElementById('fb');fb.className='fb on '+(ok?'ok':'no');
  var fbCn=ok?(q.fb.en_ok||''):(q.fb.en_no||'');
  var fbEn=ok?q.fb.ok:q.fb.no;
  var enId='fb-en-'+S.qIdx;
  fb.innerHTML=(ok?'<strong class="quiz-cheer">🎉 答对啦！ You got it!</strong>':'')+fbCn;
  if(fbEn){var enDiv=document.createElement('div');enDiv.style.marginTop='6px';
    var tog=document.createElement('span');tog.className='en-inline';tog.textContent='English explanation ▸';
    tog.style.cssText='font-size:11px;opacity:.7;cursor:pointer;text-decoration:underline';
    var enTxt=document.createElement('div');enTxt.id=enId;enTxt.textContent=fbEn;
    enTxt.style.cssText='display:none;margin-top:4px;font-size:11px;opacity:.85;line-height:1.5';
    tog.addEventListener('click',function(){
      var open=enTxt.style.display!=='none';
      enTxt.style.display=open?'none':'block';
      tog.textContent=open?'English explanation ▸':'Hide English ▾';
    });
    enDiv.appendChild(tog);enDiv.appendChild(enTxt);fb.appendChild(enDiv);}
  var nbb=document.getElementById('nb');nbb.disabled=false;nbb.textContent=quizNextLabel();quizUpdateNav();
  fxJudge(ok);
  var optEls=document.querySelectorAll('.opt');
  if(ok){S.qStreak=(S.qStreak||0)+1;animEl(optEls[i],'pop-ok');burstAt(optEls[i],true);addFans(10);
    feedbackBar(true,['答对啦！🎉','太棒啦！✨','真棒！🎊'][Math.floor(Math.random()*3)],S.qStreak>=2?'连对 '+S.qStreak+' 题 · '+S.qStreak+' in a row':'Correct!',10,true);}
  else{S.qStreak=0;animEl(optEls[i],'shk-big');var ci=q.opts.findIndex(function(o){return o.correct;});setTimeout(function(){animEl(optEls[ci],'pop-ok');},350);
    feedbackBar(false,'差一点！ Not quite','正确答案是 '+'ABCD'[ci]+' · Correct answer: '+'ABCD'[ci]);}
  S.quizDone=quizAllAnswered();
  save();hbRefresh();
}
function toggleEl(id){var el=document.getElementById(id);if(el)el.style.display=el.style.display==='none'?'block':'none';}

function escAttr(t){return String(t).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function makeCnEnBlock(cn,en){return '<div data-en="'+escAttr(en)+'">'+cn+'</div>';}
function makeInsBlock(cn,en){return '<div data-ins="1" data-en="'+escAttr(en)+'">'+cn+'</div>';}
function setCnEn(el,cn,en){el.textContent=cn;el.setAttribute('data-en',en);addEnToggles(el.parentNode);}
// Adds a "查看英文" toggle to every element carrying data-en
var INS_SEL='.__never__';
function enBtnCheck(){var tb=document.getElementById('en-tbtn'),sc=document.querySelector('.screen.on');if(!tb||!sc)return;tb.style.display=sc.querySelector('.en-tog,.en-auto,.en-x,.dim-en')?'':'none';}
function addEnToggles(root){
  (root||document).querySelectorAll('[data-en]').forEach(function(el){
    for(var i=0;i<el.children.length;i++){if(el.children[i].classList.contains('en-tog')||el.children[i].classList.contains('en-ins'))return;}
    if(el.matches(INS_SEL)){var d=document.createElement('div');d.className='en-ins';d.textContent=el.getAttribute('data-en');el.appendChild(d);return;}
    var b=document.createElement('button');b.type='button';b.className='en-tog';b.textContent='English ▸';
    var t=document.createElement('div');t.className='en-txt';t.textContent=el.getAttribute('data-en');t.hidden=true;
    if(getComputedStyle(el).textAlign==='center'){b.style.marginLeft='auto';b.style.marginRight='auto';}
    b.setAttribute('aria-expanded','false');
    b.addEventListener('click',function(ev){ev.stopPropagation();t.hidden=!t.hidden;b.textContent=t.hidden?'English ▸':'Hide English ▾';b.setAttribute('aria-expanded',String(!t.hidden));});
    el.appendChild(b);el.appendChild(t);
  });
}

function nextQ(){quizMove(1);}
// Show an already-answered question again (going back), without changing the score.
function reviewQ(){
  renderQ();var q=Qs[S.qIdx],i=S.qPick[S.qIdx],ok=!!q.opts[i].correct;S.qAns=true;
  document.querySelectorAll('.opt').forEach(function(b,j){b.classList.add('dis');if(q.opts[j].correct)b.classList.add('ok');else if(j===i&&!ok)b.classList.add('no');});
  var fb=document.getElementById('fb');fb.className='fb on '+(ok?'ok':'no');
  fb.innerHTML=''+(ok?(q.fb.en_ok||''):(q.fb.en_no||''));
  var nb=document.getElementById('nb');nb.disabled=false;nb.textContent=quizNextLabel();quizUpdateNav();
  scheduleWrap();
}

// ── QUIZ SUMMARY ───────────────────────────────
function showQuizSummary(){
  var correct=S.qScore;var total=Qs.length;
  var rows=Qs.map(function(q,i){
    var ok=S.qResults&&S.qResults[i];
    return '<div style="display:flex;align-items:flex-start;gap:10px;padding:10px 0;border-bottom:1px solid #F5E4D6">'
      +'<span style="font-size:16px;flex-shrink:0;margin-top:1px">'+(ok?'<span class="rep-ok">✓</span>':'<span class="rep-no">✗</span>')+'</span>'
      +'<div><div style="font-size:11px;color:#776151;margin-bottom:2px">'+q.tag+'</div>'
      +'<div style="font-size:13px;font-weight:500;color:#1F1A17;margin-bottom:2px" data-en="'+escAttr(q.en)+'">'+q.cn+'</div></div></div>';
  }).join('');
  var scoreMsg=correct===total?'满分！你完全读懂了这条视频。':correct>=3?'答对了'+correct+'题——理解得不错！':'答对了'+correct+'题，继续加油。';
  var scoreEn=correct===total?'Full marks! You fully understood this video.':correct>=3?'You got '+correct+' right — good understanding!':'You got '+correct+' right. Keep going!';
  document.getElementById('qbody').innerHTML=
    '<div style="text-align:center;padding:16px 0 12px">'
    +'<div class="mark">'+MARK_CHECK+'</div>'
    +'<div style="font-size:20px;font-weight:600;font-family:var(--serif);color:#1F1A17;margin-bottom:4px">'+correct+' / '+total+'</div>'
    +'<div style="font-size:13px;color:#776151;text-align:center">'+makeCnEnBlock(scoreMsg,scoreEn)+'</div></div>'
    +'<div style="margin-bottom:14px">'+rows+'</div>'
    +'<button class="pbtn" onclick="goStaging()">继续：视频结构任务 Continue: video structure →</button>'
    +'<button type="button" class="sbtn" style="width:100%;margin-top:8px" onclick="freshQuiz()">重新做一遍 Redo the questions</button>';
  document.getElementById('qdots').innerHTML='';
  var ctl=document.getElementById('quiz-controls');if(ctl)ctl.hidden=true;
}

// ── STAGING (connect-the-lines 连线题) ─────────────────────────
var stageColors=[
  {bg:'#F1ECE8',border:'#776151',text:'#5E4D41',stroke:'#776151',num:'①'},
  {bg:'#E5EEE2',border:'#436139',text:'#364D2E',stroke:'#436139',num:'②'},
  {bg:'#F8ECE1',border:'#8B5221',text:'#6E411A',stroke:'#8B5221',num:'③'},
  {bg:'#F7F0EA',border:'#B0512C',text:'#924324',stroke:'#B0512C',num:'④'},
  {bg:'#E8F0F1',border:'#395C61',text:'#304E53',stroke:'#395C61',num:'⑤'},
  {bg:'#F6EEE8',border:'#81535E',text:'#6B454E',stroke:'#81535E',num:'⑥'}
];
var matchState={};var selLabel=null;var lblOrder=[];var isDragging=false;var dragFromId=null;var dragFromDi=-1;var dragWasSel=false;var dragWasMatched=false;

function toggleStageEn(force){var sc=document.getElementById('s-staging');var on=force===undefined?!sc.classList.contains('seg-full'):force;sc.classList.toggle('seg-full',on);var b=document.getElementById('stage-en-btn');b.textContent=on?'🌐 Hide English':'🌐 Show full English';b.setAttribute('aria-pressed',on?'true':'false');if(typeof drawLines==='function')setTimeout(drawLines,30);}
var MODEQ=[
 {q:'「不看我这一头黄毛」，他一边说一边捋自己的头发',qe:'“If you don’t look at my blond hair”: as he says it, he strokes his hair',a:'img',why:'捋头发是动作，要看画面。',we:'Stroking his hair is an action; you need the picture.'},
 {q:'老婆给他染头发的时候，他大叫了一声',qe:'While his wife dyes his hair, he lets out a yell',a:'sp',why:'听他的叫声，就知道他觉得很凉。',we:'From his yell, you can tell he feels very cold.'},
 {q:'「眼皮咬合力堪比鳄鱼」',qe:'“Eyelid bite force rivals a crocodile’s”',a:'cap',why:'这个玩笑是屏幕上的花字，没人说出来。',we:'The joke is on-screen text (花字); nobody says it.'},
 {q:'画面突然变成黑白漫画风，定格，配音「救命，救命」（可以选不止一个）',qe:'The picture suddenly turns into a black-and-white comic and freezes, with a voice-over: “Help, help” (you can choose more than one)',a:'all',why:'三个都有：「救命」有人说，也是屏幕上的字，黑白漫画定格在画面里。',we:'All three: “Help” is spoken and also on screen, and the black-and-white comic freeze is in the picture.'},
 {q:'最后的「伪装失败」',qe:'“伪装失败” (Disguise failed) at the end',a:'cap',why:'结果只用一行花字，没人说话。',we:'The Result is just one line of on-screen text; nobody speaks.'}
];
var MODE_L={sp:'有人说 Spoken',cap:'屏幕上的字 On-screen text',img:'画面里的动作 In the picture'},MODE_SUB={sp:'说的话、声音 speech, sounds',cap:'字幕、花字 captions, on-screen text',img:'动作、特效 actions, effects'};
function modesDone(){return !!S.modePicks&&S.modeVer===5&&Object.keys(S.modePicks).length>=MODEQ.length;}
function modesLeft(){return MODEQ.length-(S.modePicks?Object.keys(S.modePicks).length:0);}
function modesBtn(){var b=document.getElementById('modes-next'),e=document.getElementById('modes-left');if(!b)return;var n=modesLeft();b.classList.toggle('btn-wait',n>0);
  e.style.display=n>0?'block':'none';e.innerHTML=n>0?'还有 '+n+' 题没选<span class="en-x"> · '+n+' left</span>':'';}
function modesNext(){var n=modesLeft();if(n>0){var c=null;for(var i=0;i<MODEQ.length;i++)if(!(S.modePicks&&S.modePicks[i]!=null)){c=document.getElementById('mq-'+i);break;}
  if(c&&c.scrollIntoView)c.scrollIntoView({block:'center',behavior:'smooth'});guideSay('think','还有 '+n+' 题没选，先做完再继续。','There are still '+n+' to choose. Finish them first.',5000);return;}goChoices();}
function goModes(){if(S.modeVer!==5){S.modePicks={};S.modeVer=5;save();}renderModeQ();modesBtn();show('s-modes');}
function renderModeQ(){var el=document.getElementById('mode-q');if(!el)return;
  el.innerHTML=MODEQ.map(function(m,i){return '<div class="mode-card" id="mq-'+i+'"><div class="mode-q" data-en="'+escAttr(m.qe)+'">'+esc(m.q)+'</div><div class="mode-btns">'
    +['sp','cap','img'].map(function(k){return '<button type="button" class="mode-btn" onclick="'+(m.a==='all'?'modeToggle('+i+',this)':'pickMode('+i+',\''+k+'\')')+'">'+MODE_L[k].split(' ')[0]+'<span class="en-x"> '+MODE_L[k].split(' ').slice(1).join(' ')+'</span><span class="mode-sub">'+MODE_SUB[k].split(' ')[0]+'<span class="en-x"> '+MODE_SUB[k].split(' ').slice(1).join(' ')+'</span></span></button>';}).join('')+'</div>'+(m.a==='all'?'<button type="button" class="mode-chk" disabled onclick="modeCheck('+i+')">选好了 <span class="en-x">Check</span></button>':'')+'<div class="mode-why" hidden></div></div>';}).join('');
  if(S.modePicks)Object.keys(S.modePicks).forEach(function(i){pickMode(+i,S.modePicks[i],true);});}
function pickMode(i,k,quiet){var m=MODEQ[i],card=document.getElementById('mq-'+i);if(card.classList.contains('done'))return;if(!S.modePicks)S.modePicks={};S.modePicks[i]=k;save();
  card.classList.add('done');var all=m.a==='all',picked=String(k).split(','),ok=all?picked.length===3:k===m.a;
  card.querySelectorAll('.mode-btn').forEach(function(b,j){var kk=['sp','cap','img'][j];b.disabled=true;b.classList.remove('sel');if(all||kk===m.a)b.classList.add('ok');else if(kk===k)b.classList.add('no');});
  var chk=card.querySelector('.mode-chk');if(chk)chk.remove();
  var w=card.querySelector('.mode-why');w.hidden=false;w.innerHTML=makeCnEnBlock((ok?'对了！':(all?'还差一点。':'答案是「'+MODE_L[m.a].split(' ')[0]+'」。'))+m.why,(ok?'Right! ':(all?'Almost. ':'Answer: '+MODE_L[m.a].split(' ').slice(1).join(' ')+'. '))+m.we);
  modesBtn();
  if(!quiet){fxJudge(ok);if(typeof renderHub==='function')try{renderHub();}catch(e){}
    if(!modesLeft())setTimeout(function(){var b=document.getElementById('modes-next');if(b&&b.scrollIntoView)b.scrollIntoView({block:'center',behavior:'smooth'});},1200);}}
function modeToggle(i,b){b.classList.toggle('sel');var c=document.getElementById('mq-'+i);c.querySelector('.mode-chk').disabled=!c.querySelector('.mode-btn.sel');}
function modeCheck(i){var c=document.getElementById('mq-'+i),ks=[];c.querySelectorAll('.mode-btn').forEach(function(b,j){if(b.classList.contains('sel'))ks.push(['sp','cap','img'][j]);});if(ks.length)pickMode(i,ks.join(','));}
function goStaging(){
  if(S.stageVer!==6){S.stageMatch=null;if(S.stageCorrect!=null&&S.stageCorrect>6)S.stageCorrect=6;S.stageVer=6;save();}
  matchState={};selLabel=null;
  lblOrder=stageData.map(function(_,i){return i;});   // stages stay in order ①–⑤; only the clips are shuffled
  var labelsEl=document.getElementById('match-labels');labelsEl.innerHTML='';
  var segsEl=document.getElementById('match-segs');segsEl.innerHTML='';
  lblOrder.forEach(function(di){
    var s=stageData[di];var col=stageColors[di];
    var el=document.createElement('div');
    el.className='match-lbl';el.id='lbl-'+s.id;
    el.style.background=col.bg;el.style.border='2px solid '+col.border;el.style.color=col.text;
    el.innerHTML='<span class="match-lbl-num">'+col.num+'</span>'
      +'<div class="match-lbl-name">'+s.label+(s.tag?' <span class="match-tag">'+s.tag+'</span>':'')+'</div>'
      +'<div class="match-lbl-sub">'+s.label_en+'</div>';
    // taps and drags on labels are both handled in setupDragListeners (pointer events)
    labelsEl.appendChild(el);
  });
  var segOrder=stageData.map(function(_,i){return i;});
  for(var si=segOrder.length-1;si>0;si--){
    var sj=Math.floor(Math.random()*(si+1));var st=segOrder[si];segOrder[si]=segOrder[sj];segOrder[sj]=st;
  }
  segOrder.forEach(function(di){
    var s=stageData[di];
    var el=document.createElement('div');
    el.className='match-seg';el.id='seg-'+di;
    el.dataset.di=di;
    el.innerHTML='<div class="seg-cn">'+s.desc+'</div><div class="seg-en">'+s.desc_en+'</div>';
    el.addEventListener('click',function(){onSegClick(di);});
    segsEl.appendChild(el);
  });
  document.getElementById('stage-check-btn').disabled=true;
  document.getElementById('stage-result').style.display='none';
  document.getElementById('stage-check-btn').style.display='block';
  document.getElementById('stage-err').style.display='none';
  // restore saved matches (and results, if already checked)
  if(S.stageMatch){Object.keys(S.stageMatch).forEach(function(id){if(stageData.some(function(s){return s.id===id;})){matchState[id]=S.stageMatch[id];updateLabelDone(id);}});
    document.getElementById('stage-check-btn').disabled=Object.keys(matchState).length<stageData.length;}
  drawLines();
  show('s-staging');
  setupDragListeners();
  if(S.stageCorrect!=null&&Object.keys(matchState).length===stageData.length)checkStaging(true);
}

function onLabelClick(id,di){
  if(matchState[id]!==undefined){disconnectLabel(id);return;}
  if(selLabel===id){
    selLabel=null;
    var e=document.getElementById('lbl-'+id);if(e)e.classList.remove('sel');
    return;
  }
  if(selLabel){var old=document.getElementById('lbl-'+selLabel);if(old)old.classList.remove('sel');}
  selLabel=id;
  var e=document.getElementById('lbl-'+id);if(e)e.classList.add('sel');
}

function onSegClick(segIdx){
  if(!selLabel){
    var had=null;Object.keys(matchState).forEach(function(k){if(matchState[k]===segIdx)had=k;});
    if(had){disconnectLabel(had);return;}
    var err=document.getElementById('stage-err');
    err.textContent='请先选择一个阶段，再选择视频片段。 Choose a stage first, then a video clip.';
    err.style.display='block';
    setTimeout(function(){err.style.display='none';},2000);
    return;
  }
  var existing=null;
  Object.keys(matchState).forEach(function(k){if(matchState[k]===segIdx)existing=k;});
  if(existing===selLabel){disconnectLabel(selLabel);return;}
  if(existing){delete matchState[existing];updateLabelDone(existing);}
  matchState[selLabel]=segIdx;
  var lblEl=document.getElementById('lbl-'+selLabel);
  if(lblEl){lblEl.classList.remove('sel');lblEl.classList.add('done');}
  var justLinked=selLabel;selLabel=null;S.stageMatch=Object.assign({},matchState);save();
  document.getElementById('stage-err').style.display='none';
  drawLines();
  setTimeout(function(){walkerOnce(justLinked);},0);
  document.getElementById('stage-check-btn').disabled=Object.keys(matchState).length<stageData.length;
}

function disconnectLabel(id){
  delete matchState[id];S.stageMatch=Object.assign({},matchState);save();
  var lblEl=document.getElementById('lbl-'+id);
  if(lblEl){lblEl.classList.remove('sel','done');if(selLabel===id)selLabel=null;}
  drawLines();
  document.getElementById('stage-check-btn').disabled=true;
}

function updateLabelDone(id){
  var el=document.getElementById('lbl-'+id);if(!el)return;
  if(matchState[id]!==undefined)el.classList.add('done');
  else el.classList.remove('done');
}

function getNodeRight(el,container){
  var er=el.getBoundingClientRect();var cr=container.getBoundingClientRect();
  return{x:er.right-cr.left,y:er.top-cr.top+er.height/2};
}
function getNodeLeft(el,container){
  var er=el.getBoundingClientRect();var cr=container.getBoundingClientRect();
  return{x:er.left-cr.left,y:er.top-cr.top+er.height/2};
}

var SHOW_LINES=false;
function drawLines(previewPt){
  var svg=document.getElementById('match-svg');
  var root=document.getElementById('match-root');
  svg.innerHTML='';
  // Stage tag on each matched clip — this is what shows the match on phones, where lines are hidden
  document.querySelectorAll('.match-seg .seg-tag').forEach(function(t){t.parentNode.removeChild(t);});
  Object.keys(matchState).forEach(function(lblId){
    var segEl=document.getElementById('seg-'+matchState[lblId]);
    var di=stageData.findIndex(function(s){return s.id===lblId;});
    if(!segEl||di<0)return;
    var col=stageColors[di];var tag=document.createElement('span');
    tag.className='seg-tag';tag.style.background=col.border;tag.style.color='#FDFCFB';
    tag.textContent=col.num+' '+stageData[di].label;segEl.appendChild(tag);
  });
  if(SHOW_LINES)Object.keys(matchState).forEach(function(lblId){
    var segIdx=matchState[lblId];
    var lblEl=document.getElementById('lbl-'+lblId);
    var segEl=document.getElementById('seg-'+segIdx);
    if(!lblEl||!segEl)return;
    var di=stageData.findIndex(function(s){return s.id===lblId;});
    var col=stageColors[di];
    var A=getNodeRight(lblEl,root);var B=getNodeLeft(segEl,root);
    var cx1=A.x+(B.x-A.x)*0.45;var cy1=A.y;
    var cx2=A.x+(B.x-A.x)*0.55;var cy2=B.y;
    var isCorrect=lblEl.classList.contains('correct-lbl');
    var isWrong=lblEl.classList.contains('wrong-lbl');
    var path=document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d','M'+A.x+','+A.y+' C'+cx1+','+cy1+' '+cx2+','+cy2+' '+B.x+','+B.y);path.setAttribute('data-lbl',lblId);
    path.setAttribute('stroke',isCorrect?'#436139':isWrong?'#B0512C':col.stroke);
    path.setAttribute('stroke-width',isCorrect||isWrong?'3':'2.5');
    path.setAttribute('fill','none');
    path.setAttribute('stroke-opacity',isCorrect||isWrong?'1':'.7');
    path.setAttribute('stroke-dasharray',isCorrect||isWrong?'':'6,3');
    path.style.pointerEvents='stroke';path.style.cursor=isCorrect||isWrong?'default':'pointer';
    if(!isCorrect&&!isWrong){path.addEventListener('click',function(){disconnectLabel(lblId);});}
    svg.appendChild(path);
    if(!isCorrect&&!isWrong){
      var mx=(A.x+B.x)/2;var my=(A.y+B.y)/2;
      var circle=document.createElementNS('http://www.w3.org/2000/svg','circle');
      circle.setAttribute('cx',mx);circle.setAttribute('cy',my);circle.setAttribute('r','8');
      circle.setAttribute('fill','#FDFCFB');circle.setAttribute('stroke',col.stroke);circle.setAttribute('stroke-width','1.5');
      circle.style.pointerEvents='all';circle.style.cursor='pointer';
      var xt=document.createElementNS('http://www.w3.org/2000/svg','text');
      xt.setAttribute('x',mx);xt.setAttribute('y',my+4);xt.setAttribute('text-anchor','middle');
      xt.setAttribute('font-size','10');xt.setAttribute('fill',col.stroke);xt.setAttribute('pointer-events','none');
      xt.textContent='×';
      circle.addEventListener('click',function(){disconnectLabel(lblId);});
      svg.appendChild(circle);svg.appendChild(xt);
    }
  });
  // draw drag preview rubber-band line
  if(previewPt&&dragFromId){
    var fromEl=document.getElementById('lbl-'+dragFromId);
    if(fromEl){
      var A2=getNodeRight(fromEl,root);
      var B2=previewPt;
      var cx1b=A2.x+(B2.x-A2.x)*0.45;var cy1b=A2.y;
      var cx2b=A2.x+(B2.x-A2.x)*0.55;var cy2b=B2.y;
      var col2=stageColors[dragFromDi>=0?dragFromDi:0];
      var prev=document.createElementNS('http://www.w3.org/2000/svg','path');
      prev.setAttribute('d','M'+A2.x+','+A2.y+' C'+cx1b+','+cy1b+' '+cx2b+','+cy2b+' '+B2.x+','+B2.y);
      prev.setAttribute('stroke',col2.stroke);
      prev.setAttribute('stroke-width','2');
      prev.setAttribute('fill','none');
      prev.setAttribute('stroke-opacity','.5');
      prev.setAttribute('stroke-dasharray','5,4');
      prev.style.pointerEvents='none';
      prev.id='preview-path';svg.appendChild(prev);if(!walkRaf)walkerLoop();
    }
  }
}

function setupDragListeners(){
  var root=document.getElementById('match-root');
  var svg=document.getElementById('match-svg');
  // pointer move on root – draw preview
  root.onpointermove=function(e){
    if(!isDragging)return;
    var cr=root.getBoundingClientRect();
    var pt={x:e.clientX-cr.left,y:e.clientY-cr.top};
    drawLines(pt);
  };
  // pointer up on root – cancel drag if not over a seg
  root.onpointerup=function(e){
    if(!isDragging)return;
    isDragging=false;walkerHide();
    root.releasePointerCapture&&root.releasePointerCapture(e.pointerId);
    // check if released over a seg
    var target=document.elementFromPoint(e.clientX,e.clientY);
    var segEl=target&&(target.closest?target.closest('.match-seg'):null);
    var lblHit=target&&(target.closest?target.closest('.match-lbl'):null);
    if(segEl&&segEl.dataset&&segEl.dataset.di!==undefined){
      var di=parseInt(segEl.dataset.di,10);
      onSegClick(di);
    } else if(lblHit&&dragFromId&&lblHit.id==='lbl-'+dragFromId){
      // a tap on a label (no drag): matched → undo; already selected → deselect; else keep selected
      if(dragWasMatched){disconnectLabel(dragFromId);}
      else if(dragWasSel){lblHit.classList.remove('sel');selLabel=null;}
    } else {
      // cancel – deselect
      if(dragFromId){
        var lblEl=document.getElementById('lbl-'+dragFromId);
        if(lblEl&&selLabel===dragFromId){lblEl.classList.remove('sel');}
      }
      selLabel=null;
    }
    dragFromId=null;dragFromDi=-1;
    drawLines();
  };
  // attach pointerdown to each label for drag start
  document.querySelectorAll('.match-lbl').forEach(function(lblEl){
    lblEl.onpointerdown=function(e){
      var id=lblEl.id.replace('lbl-','');
      var di=stageData.findIndex(function(s){return s.id===id;});
      if(lblEl.classList.contains('correct-lbl')||lblEl.classList.contains('wrong-lbl'))return;
      e.preventDefault();
      dragWasSel=(selLabel===id);
      dragWasMatched=(matchState[id]!==undefined);
      isDragging=true;
      dragFromId=id;
      dragFromDi=di;
      selLabel=id;
      // clear old sel
      document.querySelectorAll('.match-lbl.sel').forEach(function(x){x.classList.remove('sel');});
      lblEl.classList.add('sel');
      root.setPointerCapture&&root.setPointerCapture(e.pointerId);
    };
  });
}

function checkStaging(quiet){
  var correct=0;
  stageData.forEach(function(s,i){
    var lblEl=document.getElementById('lbl-'+s.id);
    var segEl=document.getElementById('seg-'+i);
    if(lblEl){lblEl.classList.remove('sel','done');}
    if(segEl){segEl.classList.remove('seg-active');}
    if(matchState[s.id]===i){
      correct++;
      if(lblEl)lblEl.classList.add('correct-lbl');
      if(segEl){segEl.classList.add('correct-seg','seg-locked');}
    } else {
      if(lblEl)lblEl.classList.add('wrong-lbl');
      var wrongSegEl=segEl;
      if(wrongSegEl){
        wrongSegEl.classList.add('wrong-seg','seg-locked');
        wrongSegEl.classList.add('shk');
        setTimeout(function(){wrongSegEl.classList.remove('shk');},400);
      }
    }
  });
  drawLines();
  document.getElementById('stage-insight').innerHTML=COURSE!==1?makeCnEnBlock(CUR.insight[0],CUR.insight[1]):makeCnEnBlock(
    '铁蛋这条视频有六个阶段：打招呼、动机、挑战设定、准备、挑战过程、结果。<strong>挑战过程和结果是成对出现的</strong>：见孩子 → 孩子的反应；见丈母娘 → 丈母娘和儿子的反应。一共两轮。'
    +'<br>结果不只靠说：丈母娘的笑声已经告诉观众伪装失败了，最后一行花字「伪装失败」再确认一次。'
    ,'Tyler\u0027s video has six stages: Greeting, Motivation, Challenge set-up, Preparation, Challenge process, Result. The Challenge process and Result come in pairs: meeting his children → their reaction; meeting his mother-in-law → her and his son\u0027s reactions. Two rounds in all. The result is not only said: her laughter already shows the disguise failed, and the caption “伪装失败” confirms it.');
  document.getElementById('stage-result').style.display='block';
  document.getElementById('stage-check-btn').style.display='none';

  S.stageCorrect=correct;save();if(quiet)return;fxJudge(correct===stageData.length);
  document.querySelectorAll('.match-seg.correct-seg').forEach(function(el,k){setTimeout(function(){animEl(el,'pop-ok');burstAt(el,true);},k*180);});
  addFans(correct*10);
  if(correct===stageData.length)feedbackBar(true,'全部配对正确！','All matched!',correct*10);
  else feedbackBar(false,'对了 '+correct+' 个 · '+correct+'/'+stageData.length+' correct','看看下面的解释 · Read the explanation below',correct?correct*10:0);
}
function showStagingSummary(){show('s-staging-summary');}
function finishL1(){
  unlock(2);S.l1Done=true;save();
  document.getElementById('re').innerHTML=MARK_CHECK;
  document.getElementById('rt2').textContent='Lesson 2 完成！';
  setCnEn(document.getElementById('rs2'),'答对了 '+S.qScore+' / 5 题！接着去 Lesson 3 看评论吧。','You got '+S.qScore+' / 5 right! Next, try Lesson 3.');
  document.getElementById('sco').textContent=S.qScore+' / 5';
  document.getElementById('scol').textContent='理解得分 Comprehension score';
  document.getElementById('fan-total').textContent=S.fans;
  document.getElementById('r-insight').innerHTML=makeCnEnBlock(
    '你看懂了铁蛋的视频。接下来，看看网友在评论区怎么回应。',
    'You understood Tiedan\'s video. Next, see how viewers respond in the comments.');
  var rn=document.getElementById('r-next');rn.hidden=false;document.getElementById('r-back').className='sbtn';
  if(COURSE!==1){setCnEn(document.getElementById('rs2'),'答对了 '+S.qScore+' / 5 题！这条视频学完了。','You got '+S.qScore+' / 5 right! You have finished this video.');
    document.getElementById('r-insight').innerHTML=makeCnEnBlock('你看懂了这条视频的结构。回到精讲视频目录，学下一条吧。','You understood the structure of this video. Go back to the video list and try the next one.');
    rn.setAttribute('onclick','goChallengeVideos()');rn.innerHTML='回到精讲视频目录 <span>Back to the video list</span> →';}
  else{rn.setAttribute('onclick',"tJump('dm0')");rn.innerHTML='下一步：Lesson 3 看评论 <span>Next: Lesson 3, read comments</span> →';}
  if(COURSE!==1&&unitReady()){document.getElementById('r-insight').innerHTML=makeCnEnBlock('三个视频的现有任务都做完了！接下来，比较三条视频，再设计自己的挑战。','You finished the available tasks for all three videos. Compare them, then plan your own challenge.');
    rn.setAttribute('onclick',"tJump('cmp')");rn.innerHTML='开始单元任务 <span>Start the unit project</span> →';}
  if(!courseStats(COURSE).slice(4,8).every(Boolean)){
    document.getElementById('rt2').textContent='Lesson 2 · 学习记录';
    setCnEn(document.getElementById('rs2'),'还有练习没做完，随时可以回来继续。','You can return to unfinished tasks at any time.');
    document.getElementById('r-insight').innerHTML=makeCnEnBlock('回到任务列表，选择想做的练习。','Choose your next activity in the task list.');
    rn.setAttribute('onclick','backToHub()');rn.textContent='查看任务 View tasks →';
  }
  renderHub();show('s-result');
}

// ── DANMU (3 rounds) ─────────────────────────────────────────
var dmTimers=[];
function resetDmWrong(r){if(!S.dmWrongItems)S.dmWrongItems=[[],[],[]];if(r<3){S.dmWrongItems[r]=[];S.dmWrong[r]=0;}}
function initDanmu(){
  S.dmRound=0;resetDmWrong(0);
  document.getElementById('dm-btn').style.display='block';
  document.getElementById('dm-between').style.display='none';
  document.getElementById('dm-done').style.display='none';
  document.getElementById('dm-caught').textContent='0';
  document.getElementById('dm-round').textContent='1';
  document.getElementById('dm-fill').style.width='0%';
  document.getElementById('danmu-screen').innerHTML='';
  var r0=dmRounds[0];document.getElementById('dm-task-banner').innerHTML=makeInsBlock(r0.task,r0.task_en);
  dmTimers.forEach(function(t){clearTimeout(t);clearInterval(t);});dmTimers=[];
}
function startDanmuRound(){
  document.getElementById('dm-btn').style.display='none';
  document.getElementById('dm-between').style.display='none';
  document.getElementById('dm-caught').textContent='0';
  document.getElementById('dm-fill').style.width='0%';
  var scr=document.getElementById('danmu-screen');scr.innerHTML='';
  var round=dmRounds[S.dmRound];
  var total=Math.min(DM_PICKS,round.items.filter(function(i){return i.type===round.target;}).length);   // learners pick 3 per round
  document.getElementById('dm-need').textContent=total;
  guideHide();
  if(!S.dmWrongItems)S.dmWrongItems=[[],[],[]];
  if(!S.dmWrongItems[S.dmRound])S.dmWrongItems[S.dmRound]=[];
  launchWave(round,0,total,scr);
}
var DM_PICKS=3;
function dmPicks(a,b){return Object.keys(a||{}).length+Object.keys(b||{}).length;}
function launchWave(round,caught,total,scr,taggedOk,taggedWrong){
  if(!taggedOk)taggedOk={};
  if(!taggedWrong)taggedWrong={};
  var W=scr.offsetWidth||400;
  var ROW_H=W<480?44:52;
  var ROWS=Math.max(3,Math.floor(((scr.offsetHeight||312)-40)/ROW_H)+1);
  var DUR=dmDur();             // time for one danmu to cross the screen — set by the speed slider
  var SPACING=Math.round(DUR*0.115); // gap between danmu scales with the speed
  scr.innerHTML='';
  var combo=0;
  // shuffle the order every pass so distractors are mixed in with the answers
  var order=round.items.slice();
  for(var si=order.length-1;si>0;si--){var sj=Math.floor(Math.random()*(si+1));var sx=order[si];order[si]=order[sj];order[sj]=sx;}
  order.forEach(function(item,idx){
    var t=setTimeout(function(){
      var el=document.createElement('div');el.className='danmu-item';
      el.innerHTML=item.txt+(item.en?'<span class="dm-en-gloss"> — '+item.en+'</span>':'');
      el.style.background=item.col;el.style.color=item.tc;
      el.style.top=((idx%ROWS)*ROW_H+8)+'px';
      var dur=dmDur();el.style.left=(W+10)+'px';el.style.transition='left '+dur+'ms linear';
      // Restore tagged state from previous wave
      if(taggedOk[item.txt]){el.classList.add('tagged-ok');}
      else if(taggedWrong[item.txt]){el.classList.add('tagged-wrong');}
      el.addEventListener('click',function(){
        if(el.classList.contains('tagged-ok')||el.classList.contains('tagged-wrong'))return;
        if(dmPicks(taggedOk,taggedWrong)>=total)return;
        if(item.type===round.target){
          el.classList.add('tagged-ok');taggedOk[item.txt]=true;caught++;combo++;fxJudge(true);addFans(5);if(combo>=3&&combo%3===0)animEl(document.querySelector('.danmu-wrap'),'dm-glow');
          dmPop(scr,el,true,'✓ '+DM_CAT_CN[round.target]+(combo>=2?'  连对 ×'+combo:''),'About '+DM_CAT_EN[round.target]+(combo>=2?' · combo ×'+combo:''));
          document.getElementById('guide').setAttribute('data-mood','happy');
        } else {
          el.classList.add('tagged-wrong');taggedWrong[item.txt]=true;combo=0;fxJudge(false);
          dmPop(scr,el,false,'✗ 这是'+(DM_CAT_CN[DM_CAT[item.txt]]||'别的话题'),'This one is about '+(DM_CAT_EN[DM_CAT[item.txt]]||'something else'));
          if(S.dmWrongItems[S.dmRound].indexOf(item.txt)<0)S.dmWrongItems[S.dmRound].push(item.txt);
          S.dmWrong[S.dmRound]=S.dmWrongItems[S.dmRound].length;save();
          document.getElementById('guide').setAttribute('data-mood','oops');
        }
        // the round ends once the learner has picked as many danmu as the round asks for, right or wrong
        var picks=dmPicks(taggedOk,taggedWrong);
        document.getElementById('dm-caught').textContent=picks;
        document.getElementById('dm-fill').style.width=Math.round(picks/total*100)+'%';
        if(picks>=total){
          dmTimers.forEach(function(t){clearTimeout(t);clearInterval(t);});dmTimers=[];
          S.dmScores[S.dmRound]=caught;
          setTimeout(function(){endDanmuRound(round,caught);},500);
        }
      });
      scr.appendChild(el);
      requestAnimationFrame(function(){requestAnimationFrame(function(){el.style.left='-300px';});});
      el.addEventListener('transitionend',function(){if(el.parentNode)el.parentNode.removeChild(el);});
      setTimeout(function(){if(el.parentNode)el.parentNode.removeChild(el);},dur*4);
    },idx*SPACING);dmTimers.push(t);
  });
  var relaunchDelay=round.items.length*SPACING+DUR+600;
  var rt=setTimeout(function(){
    if(dmPicks(taggedOk,taggedWrong)<total){launchWave(round,caught,total,scr,taggedOk,taggedWrong);}
  },relaunchDelay);
  dmTimers.push(rt);
}
// Explains each wrong tap: what the comment is really about
function wrongPicksHtml(r,target){
  var list=(S.dmWrongItems&&S.dmWrongItems[r])||[];
  var tcn=DM_TARGET_CN[target],ten=DM_TARGET_EN[target];
  var h='<div class="wp-box"><div class="wp-title">你点错的弹幕 · Your wrong picks</div>';
  if(!list.length){
    return h+'<div class="wp-none">'+makeCnEnBlock('这一轮没有点错，很棒！','No wrong picks this round — well done!')+'</div></div>';
  }
  list.forEach(function(txt){
    var a=DM_ABOUT[txt]||{cn:'和本轮任务无关',en:'not related to this round\u0027s task'};
    h+='<div class="wp-item"><div class="wp-quote">「'+esc(txt)+'」</div>'
      +makeCnEnBlock('这条不是在说'+tcn+'。它'+esc(a.cn)+'。',
        'This one is not about '+ten+'. It '+a.en+'.')+'</div>';
  });
  return h+'</div>';
}
function endDanmuRound(round,caught){
  var total=Math.min(DM_PICKS,round.items.filter(function(i){return i.type===round.target;}).length);   // learners pick 3 per round
  var insHtml='<strong>选对了 '+caught+' / '+total+' 条 · '+caught+' of your '+total+' picks were right</strong><br>'
    +makeCnEnBlock(round.insight,round.insight_en)+wrongPicksHtml(S.dmRound,round.target);
  document.getElementById('dm-round-insight').innerHTML=insHtml;
  S.dmDone[S.dmRound]=true;save();
  var nWrong=(S.dmWrongItems&&S.dmWrongItems[S.dmRound]||[]).length;
  document.getElementById('dm-between').style.display='block';
  var isLast=S.dmRound>=dmRounds.length-1;
  document.getElementById('dm-next-btn').textContent=isLast?'查看总结 See the summary →':'下一轮 Next round →';
  guideSay('happy','这一轮选好了！往下看看结果。','This round is done! Look below for your result.',6000);
  setTimeout(function(){var b=document.getElementById('dm-between');if(b&&b.scrollIntoView)b.scrollIntoView({block:'start',behavior:'smooth'});},300);
}
function nextDanmuRound(){
  S.dmRound++;setTimeout(hbRefresh,0);
  resetDmWrong(S.dmRound);
  if(S.dmRound>=dmRounds.length){
    showDanmuDone();return;
  }
  document.getElementById('dm-between').style.display='none';
  document.getElementById('dm-round').textContent=S.dmRound+1;
  var r=dmRounds[S.dmRound];
  document.getElementById('dm-task-banner').innerHTML=makeInsBlock(r.task,r.task_en);
  document.getElementById('danmu-screen').innerHTML='';
  document.getElementById('dm-btn').style.display='block';
}
function showDanmuDone(){
  document.getElementById('dm-between').style.display='none';
  var scoreHtml='';
  var labels=['语言能力 Language','外貌造型 Looks','家庭氛围 Family'];
  S.dmScores.forEach(function(sc,i){
    scoreHtml+='<div class="dm-score-box"><div class="dm-score-val">'+sc+'</div><div class="dm-score-lbl">'+labels[i]+'</div></div>';
  });
  document.getElementById('dm-score-row').innerHTML=scoreHtml;
  document.getElementById('dm-final-insight').innerHTML=makeCnEnBlock(
    '写评论可以很直接：说他的中文、他的样子、他的家人都行。',
    'Comments can be direct: about his Chinese, his looks or his family.');
  document.getElementById('dm-done').style.display='block';

}

// ── WRITE COMMENT ─────────────────────────────────────────────
function renderFormStep(){
  var l=document.getElementById('form-link');if(l)l.href=SURVEY_URL||'#';
  var f=document.getElementById('form-feed');
  if(f)f.innerHTML=REPLY_TARGETS.map(function(id){var c=rcById(id);
    return '<div class="f-item">'+avatar(c.who)+'<div class="f-body"><div class="f-who">'+esc(c.who)+'</div><div class="f-text" data-en="'+escAttr(c.en)+'">'+esc(c.cn)+'</div><div class="f-meta">'+(c.replies?'<span>'+c.replies+' 条回复</span>':'')+'</div></div><div class="f-like">'+HEART+'<span>'+fmtN(c.likes)+'</span></div></div>';}).join('');
  var ck=document.getElementById('form-done-chk');if(ck)ck.checked=!!S.formDone;
  var nb=document.getElementById('form-next');if(nb)nb.style.display=S.formDone?'':'none';
}
function formDone(v){S.formDone=!!v;save();var nb=document.getElementById('form-next');if(nb)nb.style.display=v?'':'none';
  if(v){fxJudge(true);if(!S.commentFansGiven){S.commentFansGiven=true;addFans(30);}guideSay('happy','提交好了！老师会看你的评论和回复。','Submitted! The teacher will read your comment and reply.',6000);}renderHub();}
function goWriteComment(){
  S.checkedItems={};
  renderFormStep();
  document.getElementById('check-comment-btn').textContent='检查我的评论 Check →';
  document.getElementById('comment-input').value=S.comment||'';
  document.getElementById('emoji-bar-comment').innerHTML=emojiBarHtml('comment-input');renderCommentImg();
  document.getElementById('comment-result').style.display='none';
  document.getElementById('comment-err').classList.remove('on');
  var checks=commentCriteria.map(function(c){
    return '<div class="check-row" data-en="'+escAttr(c.en)+'">'
      +'<button type="button" class="check-item" id="chk-'+c.id+'" aria-pressed="false" onclick="toggleCheck(\''+c.id+'\')">'
      +'<span class="check-box" id="chkbox-'+c.id+'"></span>'
      +'<span class="check-txt">'+c.text+'</span></button></div>';
  }).join('');
  document.getElementById('comment-checklist').innerHTML=checks;
  show('s-write');
}
function toggleCheck(id){
  S.checkedItems[id]=!S.checkedItems[id];
  var item=document.getElementById('chk-'+id);
  var box=document.getElementById('chkbox-'+id);
  if(S.checkedItems[id]){item.classList.add('checked');box.innerHTML='✓';}
  else{item.classList.remove('checked');box.innerHTML='';}
  item.setAttribute('aria-pressed',S.checkedItems[id]?'true':'false');
  save();
}
function checkComment(){
  var val=document.getElementById('comment-input').value.trim();
  if(!val&&!S.commentImg){document.getElementById('comment-err').classList.add('on');return;}
  document.getElementById('comment-err').classList.remove('on');
  S.comment=val;S.commentChecked=true;
  if(!val){S.langResult=[{lv:'good',cn:'这是一条只有图片的评论——就像这条视频点赞最多的那条！没有文字，所以跳过语言检查。',en:'This is a picture-only comment, just like the most-liked comment on this video! There is no text, so the language check is skipped.'}];}
  else{S.langResult=langCheck(val);
    if(S.commentImg)S.langResult.push({lv:'good',cn:'亮点：配了图片，评论更生动，也更像真实的小红书评论。',en:'Highlight: you added a picture, so the comment is livelier and more like a real Xiaohongshu comment.'});}
  renderLangCheck(S.langResult);save();
  var nWarn=S.langResult.filter(function(r){return r.lv==='warn';}).length;
  if(nWarn)guideSay('think','第一步有 '+nWarn+' 个地方可以改一改。改完再检查一次吧！','Dimension 1 found '+nWarn+' thing(s) to fix. Revise and check again!',7000);
  else guideSay('happy','语言检查通过！再看第二步：放在评论区合适吗？','Language check passed! Now step 2: is it appropriate in the comment section?',7000);
  document.getElementById('check-comment-btn').textContent='修改后重新检查 Check again →';
  var checked=Object.values(S.checkedItems).filter(Boolean).length;
  document.getElementById('comment-insight').innerHTML=makeCnEnBlock(
    '说视频里一个具体的地方，说点新的（像谁？一个问题），加个表情。',
    'Point to one moment in the video, add something new (who he looks like, a question), and add an emoji.');
  document.getElementById('comment-result').style.display='block';
  if(!S.commentFansGiven){S.commentFansGiven=true;addFans(30);}
  pgSet('s-write',2);
}
function showWriteSummary(){renderSummary();show('s-write-summary');}
function finishL2(){
  S.l2Done=true;save();
  document.getElementById('re').innerHTML=MARK_CHECK;
  document.getElementById('rt2').textContent='单元项目完成！';
  setCnEn(document.getElementById('rs2'),'你已经走完了「理解 → 发帖 → 评论」三步。',"You've gone through understand, post, and comment.");
  document.getElementById('sco').textContent='';document.getElementById('scol').textContent='';
  document.getElementById('fan-total').textContent=S.fans;
  document.getElementById('r-insight').innerHTML=makeCnEnBlock(
    '你会看、会发、也会评论了。接下来，在真实的小红书上试一试！',
    'You can now read, post and comment. Next, try it on real Xiaohongshu!');
  document.getElementById('r-next').hidden=true;document.getElementById('r-back').className='pbtn';renderHub();show('s-result');
}
function retryRound(){
  document.getElementById('dm-between').style.display='none';
  document.getElementById('dm-caught').textContent='0';
  document.getElementById('dm-fill').style.width='0%';
  document.getElementById('danmu-screen').innerHTML='';
  dmTimers.forEach(function(t){clearTimeout(t);clearInterval(t);});dmTimers=[];
  document.getElementById('dm-btn').style.display='block';
}
function backToHub(){
  dmTimers.forEach(function(t){clearTimeout(t);clearInterval(t);});dmTimers=[];
  renderHub();show('s-hub');

}

// ── TEACHER JUMPS ─────────────────────────────────────────────
function tJump(where){
  if(['cmp','plan','aud','write','postintro','post','peer','reply'].includes(where))enterUnit();
  dmTimers.forEach(function(t){clearTimeout(t);clearInterval(t);});dmTimers=[];
  var badge=document.getElementById('lvbadge');
  if(where==='l1'){goWatch();}
  else if(where==='quiz'){badge.textContent='理解 Understand';startQuiz();}
  else if(where==='staging'){badge.textContent='理解 Understand';goStaging();}
  else if(where==='modes'){badge.textContent='理解 Understand';goModes();}
  else if(where==='choices'){goChoices();}
  else if(where==='cmp'){goCmp();}
  else if(where==='plan'){goPlan();}
  else if(where==='aud'){goAud();}
  else if(where.indexOf('dm')===0){
    var r=parseInt(where.slice(2),10);badge.textContent='评论 Comment';
    initDanmu();S.dmRound=r;resetDmWrong(r);
    document.getElementById('dm-round').textContent=r+1;
    document.getElementById('dm-task-banner').innerHTML=makeInsBlock(dmRounds[r].task,dmRounds[r].task_en);
    show('s-l2');
  }
  else if(where==='write'){badge.textContent='评论 Comment';goWriteComment();}
  else if(where==='likes'){goLikes();}
  else if(where==='postintro'){goPostIntro();}
  else if(where==='post'){goPost();}
  else if(where==='peer'){goPeer();}
  else if(where==='reply'){badge.textContent='评论 Comment';goReply();}
  else if(where==='report'){showReport();}
}

// ── ENGLISH GLOSS TOGGLE (danmu) ──────────────────────────────
var glossOn=window.innerWidth>520;
try{var gp=localStorage.getItem('navcsm-gloss');if(gp!==null)glossOn=gp==='1';}catch(e){}
function applyGloss(){
  document.body.classList.toggle('no-gloss',!glossOn);
  var gb=document.getElementById('gloss-btn');gb.textContent='English translation: '+(glossOn?'On':'Off');gb.setAttribute('aria-pressed',glossOn?'true':'false');
}
function toggleGloss(){glossOn=!glossOn;try{localStorage.setItem('navcsm-gloss',glossOn?'1':'0');}catch(e){}applyGloss();}

// ── LEARNING RECORD (screenshot / print) ──────────────────────
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

function showReport(){
  document.getElementById('lvbadge').textContent='我的 Me';S.newBadge=false;checkBadges();S.newBadge=false;save();tabDot();
  document.getElementById('me-prog').innerHTML=progHtml();document.getElementById('me-tools').innerHTML=toolsHtml();
  document.getElementById('stu-name').value=S.name||'';var mn=document.getElementById('me-name-s');if(mn)mn.textContent=S.name||'我的学习';
  var d=new Date();
  document.getElementById('rep-date').textContent='第 1 单元 · 挑战类视频 · '+COURSE_T[0]+' · '
    +d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  var na=function(cn,en){return '<div class="rep-na">'+cn+' <span class="en-auto">'+en+'</span></div>';};
  var btn=function(label,act,primary){return '<button type="button" class="'+(primary?'pbtn':'sbtn')+' rep-btn" onclick="'+act+'">'+label+'</button>';};
  var link=function(label,url){return url?'<a class="sbtn rep-btn" href="'+escAttr(url)+'" target="_blank" rel="noopener"'+'>'+label+'</a>':'';};
  var h='';
  // 1. Genre learned
  var qAnswered=S.qResults&&S.qResults.filter(function(x){return x!==undefined&&x!==null;}).length;
  h+='<div class="rep-sec"><div class="rep-k">1 · 我学习的帖子类型 <span class="en-auto">The post type I learned</span></div>'
    +'<div class="rep-h"><div class="rep-title">挑战类视频 <span class="en-auto">Challenge video</span></div>'+(stagingDone()?'<div class="rep-score">已学完 ✓</div>':'')+'</div>'
    +'<div class="rep-flow">'+stageData.map(s=>esc(s.label)).join(' → ')+'</div>'
    +'<div class="rep-row"><span>'+esc(COURSE_T[1])+'「'+esc(COURSE_T[0])+'」</span></div>'
    +'<div class="rep-row"><span style="flex:1">理解题 Questions</span><span>'+(qAnswered?S.qScore+' / '+Qs.length:'<span class="rep-na">未完成</span>')+'</span></div>'
    +'<div class="rep-row"><span style="flex:1">视频结构 Video structure</span><span>'+(S.stageCorrect!==null&&S.stageCorrect!==undefined?S.stageCorrect+' / '+stageData.length:'<span class="rep-na">未完成</span>')+'</span></div>'
    +'<div class="rep-acts">'+link('看视频 Watch',VIDEO_URL)+(stagingDone()?btn('复习结构 Review the stages','showStagingSummary()'):'')+'</div></div>';
  // 2. My post
  var PP=S.post||{},hasNote=!!(PP.title||PP.greet||PP.hook||PP.setup||PP.make||PP.test||PP.result);
  h+='<div class="rep-sec"><div class="rep-k">2 · 我的发布 <span class="en-auto">My post</span></div>';
  if(!hasNote)h+=na('还没有视频笔记。','No video note yet.')+'<div class="rep-acts">'+btn('去做视频笔记 Make a video note →',"tJump('post')")+'</div>';
  else{
    var body=postBody(PP).replace(/\n\n/g,'\n');if(body.length>140)body=body.slice(0,140)+'……';
    h+='<div class="rep-h"><div class="rep-title">「'+esc(PP.title||'（还没有标题）')+'」</div><div class="rep-score">'+(S.postDone?'已发到班级墙 ✓':'还没发布')+'</div></div>'
      +'<div class="rep-row" style="border-top:none;padding-top:0;color:#776151"><span>'+'视频笔记 Video note'+'</span></div>'
      +'<div class="rep-quote">'+esc(body)+'</div>'
      +'<div class="rep-acts">'+link('在班级墙查看 Open the class wall',PADLET_URL)+btn('修改 Edit','tJump(\'post\')')+'</div>';
  }
  h+='</div>';
  // 3. My comments
  h+='<div class="rep-sec"><div class="rep-k">3 · 我的评论 <span class="en-auto">My comments</span></div>';
  h+='<div class="rep-title" style="margin-bottom:6px">对铁蛋视频的评论 <span class="en-auto">On Tyler\u0027s video</span></div>';
  if(S.formDone&&!S.comment&&!S.commentImg)h+='<div class="rep-row" style="border-top:none"><span class="rep-ok">✓</span><span>评论和回复已在问卷里提交 Submitted in the form</span></div>';
  else if(!S.comment&&!S.commentImg)h+=na('还没有写评论。','No comment yet.');
  else h+='<div class="rep-quote">'+esc(S.comment||'')+(S.commentImg?'<img src="'+S.commentImg+'" alt="评论图片" style="display:block;max-width:160px;border-radius:8px;margin-top:6px">':'')+'</div>';
  if(S.reply&&S.replyTo){var rc=rcById(S.replyTo);h+='<div class="rep-row" style="border-top:none;color:#776151"><span>我的回复 · 回复 '+esc(rc.who)+'「'+esc(rc.cn)+'」</span></div><div class="rep-quote">'+esc(S.reply)+'</div>';}
  h+='<div class="rep-acts">'+(S.formDone?link('打开问卷 Open the form',SURVEY_URL):(S.comment||S.commentImg)?btn('查看评论区 See the comments','tJump(\'reply\')'):btn('去写评论 Write a comment →','tJump(\'write\')'))+'</div>';
  h+='<div class="rep-title" style="margin:14px 0 6px">对同学的评论 <span class="en-auto">On classmates\u0027 posts</span></div>'
    +(S.peerDone?'<div class="rep-row" style="border-top:none"><span class="rep-ok">✓</span><span>已给至少两位同学写了评论 Commented on at least two classmates</span></div>':na('还没有给同学评论。','Not yet.'))
    +'<div class="rep-acts">'+link('在班级墙查看 Open the class wall',PADLET_URL)+'</div>';
  h+='</div>';
  document.getElementById('rep-body').innerHTML=h+reportBlock();renderMyTools();
  show('s-report');
}




// ── DANMU SPEED SLIDER ───────────────────────────────────────
var DM_SPEEDS=[19000,16000,13000,10000,7500]; // ms to cross the screen: 很慢 → 很快
var DM_SPEED_NAMES=['很慢','慢','中','快','很快'];
var dmSpeed=3;
try{var sp=parseInt(localStorage.getItem('navcsm-speed'),10);if(sp>=1&&sp<=5)dmSpeed=sp;}catch(e){}
function dmDur(){return DM_SPEEDS[dmSpeed-1];}
function setDmSpeed(v){
  dmSpeed=Math.max(1,Math.min(5,parseInt(v,10)||3));
  try{localStorage.setItem('navcsm-speed',dmSpeed);}catch(e){}
  var r=document.getElementById('dm-speed'),t=document.getElementById('dm-speed-val');
  if(r){r.value=dmSpeed;r.setAttribute('aria-valuetext',DM_SPEED_NAMES[dmSpeed-1]);r.style.setProperty('--pct',((dmSpeed-1)/4*100)+'%');}
  if(t)t.textContent=DM_SPEED_NAMES[dmSpeed-1];
  retimeDanmu();
}
// Apply a new speed to the danmu already on screen, right away (not only to the next ones).
function retimeDanmu(){
  var scr=document.getElementById('danmu-screen');if(!scr)return;
  var W=scr.offsetWidth||400,full=W+10+300,dur=dmDur();
  scr.querySelectorAll('.danmu-item').forEach(function(el){
    var x=parseFloat(getComputedStyle(el).left);if(isNaN(x)||x<=-299)return;
    el.style.transition='none';el.style.left=x+'px';void el.offsetWidth;
    el.style.transition='left '+Math.max(50,Math.round(dur*(x+300)/full))+'ms linear';el.style.left='-300px';
  });
}

// ── SOUND EFFECTS (off by default) ───────────────────────────
var soundOn=false;
try{soundOn=localStorage.getItem('navcsm-sound')==='1';}catch(e){}
var audioCtx=null;
function ac(){if(!audioCtx){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;audioCtx=new C();}if(audioCtx.state==='suspended')audioCtx.resume();return audioCtx;}
function tone(c,type,f1,f2,t0,dur,vol){
  var o=c.createOscillator(),g=c.createGain();o.type=type;
  o.frequency.setValueAtTime(f1,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+dur);
  g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(vol,t0+0.015);g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
  o.connect(g);g.connect(c.destination);o.start(t0);o.stop(t0+dur+0.02);return o;
}
function playJudge(ok){
  if(!soundOn)return;var c=ac();if(!c)return;var t=c.currentTime;
  if(ok){ // 「绝了」: bright two-note chime
    tone(c,'sine',1046.5,0,t,0.16,0.18);tone(c,'sine',1568,0,t+0.09,0.28,0.16);tone(c,'triangle',2093,0,t+0.09,0.18,0.05);
  } else { // 「emmm」: low, wobbly "hmm"
    var o=tone(c,'triangle',220,165,t,0.42,0.16);
    var l=c.createOscillator(),lg=c.createGain();l.frequency.value=9;lg.gain.value=10;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+0.44);
  }
}
function setSoundBtn(){
  var b=document.getElementById('sound-btn');if(!b)return;
  b.setAttribute('aria-pressed',soundOn?'true':'false');
  b.setAttribute('aria-label',soundOn?'音效：开（点击关闭） Sound on (tap to turn off)':'音效：关（点击打开） Sound off (tap to turn on)');
  b.innerHTML=(soundOn
    ?'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"></path><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"></path></svg>'
    :'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"></path><path d="M16 9l5 6M21 9l-5 6"></path></svg>')
    +'<span>'+(soundOn?'音效 开':'音效 关')+'</span>';
  b.classList.toggle('on',soundOn);
}
function toggleSound(){soundOn=!soundOn;try{localStorage.setItem('navcsm-sound',soundOn?'1':'0');}catch(e){}setSoundBtn();if(soundOn)playJudge(true);}

// ── MICRO-INTERACTIONS ────────────────────────────────────────
var FX_OK=!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
var FX_COLORS=['#C1572D','#D48846','#436139','#395C61','#EBBBA8'];
var FX_WORDS=['赞','哈','6','好','绝','爱','+1','酷'];
var FX_HEART='<svg viewBox="0 0 24 24" width="18" height="18"><circle cx="12.00" cy="6.80" r="4.6" fill="currentColor"></circle><circle cx="16.95" cy="10.39" r="4.6" fill="currentColor"></circle><circle cx="15.06" cy="16.21" r="4.6" fill="currentColor"></circle><circle cx="8.94" cy="16.21" r="4.6" fill="currentColor"></circle><circle cx="7.05" cy="10.39" r="4.6" fill="currentColor"></circle><circle cx="12" cy="12" r="2.6" fill="#E8BF9C"></circle></svg>';
var fxLast=-1;
function fxLayer(){var l=document.getElementById('fx-layer');if(!l){l=document.createElement('div');l.id='fx-layer';l.setAttribute('aria-hidden','true');document.body.appendChild(l);}return l;}
function fxEl(cls,x,y,html){var e=document.createElement('div');e.className='fx '+cls;if(html)e.innerHTML=html;e.style.left=x+'px';e.style.top=y+'px';fxLayer().appendChild(e);return e;}
function fxRun(e,frames,ms,easing){if(!e.animate){e.remove();return;}var a=e.animate(frames,{duration:ms,easing:easing||'cubic-bezier(.2,.7,.3,1)',fill:'forwards'});a.onfinish=function(){e.remove();};}
function rnd(a,b){return a+Math.random()*(b-a);}
function tapFx(x,y){
  if(!FX_OK)return;
  // one unified tap effect: a plum blossom (梅花) blooms, then a few petals drift away
  var m=fxEl('fx-heart',x-9,y-9,FX_HEART);m.style.color='#C1572D';
  fxRun(m,[{transform:'scale(.2) rotate(-40deg)',opacity:0},{transform:'scale(1.9) rotate(10deg)',opacity:1,offset:.35},{transform:'scale(1.7) rotate(20deg)',opacity:1,offset:.7},{transform:'scale(1.8) rotate(30deg) translateY(-6px)',opacity:0}],750);
  var PLUM=['#E6AA92','#F0C8B8','#E6AA92'];
  for(var j=0;j<3;j++){var h=fxEl('fx-heart',x-9,y-9,FX_HEART);h.style.color=PLUM[j];
    var ang=(j/3)*Math.PI*2+rnd(-.4,.4),d=rnd(26,40),rt=rnd(120,260)*(j%2?-1:1);
    fxRun(h,[{transform:'translate(0,0) scale(.2)',opacity:0},{transform:'translate('+Math.cos(ang)*d*.5+'px,'+Math.sin(ang)*d*.5+'px) scale(.55) rotate('+rt*.4+'deg)',opacity:1,offset:.3},{transform:'translate('+Math.cos(ang)*d+'px,'+(Math.sin(ang)*d+18)+'px) scale(.4) rotate('+rt+'deg)',opacity:0}],800+j*80);}
}
function confetti(x,y,count){
  if(!FX_OK)return;
  for(var i=0;i<(count||22);i++){var e=fxEl('fx-conf',x,y);e.style.background=FX_COLORS[i%FX_COLORS.length];
    var dx=rnd(-150,40),up=rnd(90,190),rot=rnd(-540,540);
    fxRun(e,[{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate('+dx*.6+'px,-'+up+'px) rotate('+rot/2+'deg)',opacity:1,offset:.45},{transform:'translate('+dx+'px,'+rnd(-40,60)+'px) rotate('+rot+'deg)',opacity:0}],rnd(1000,1500),'cubic-bezier(.15,.6,.4,1)');}
}
function confettiFromGuide(){var a=document.getElementById('guide-av');if(!a)return;var r=a.getBoundingClientRect();confetti(r.left+r.width/2,r.top+10,26);}
var fxJudged=null;
function fxJudge(ok){fxJudged=!!ok;}
function judgeFx(ok,x,y){if(typeof ollie==='function')ollie(ok?'yay':'toy');
  playJudge(ok);
  // no floating words: Ollie's reaction is the feedback
}
document.addEventListener('click',function(e){
  fxJudged=null;
  var x=e.clientX,y=e.clientY;
  if(!x&&!y&&e.target&&e.target.getBoundingClientRect){var r=e.target.getBoundingClientRect();x=r.left+r.width/2;y=r.top+r.height/2;}
  setTimeout(function(){if(fxJudged!==null)judgeFx(fxJudged,x,y);fxJudged=null;},0);
},true);

// little 奥莉 walking along the matching lines
var walkRaf=null;
function walkerAt(path,t){
  var w=document.getElementById('walker');if(!w||!path)return;
  var L=path.getTotalLength();if(!L){w.style.display='none';return;}
  var pt=path.getPointAtLength(L*t);w.style.display='block';w.style.transform='translate('+(pt.x-14)+'px,'+(pt.y-24)+'px)';
}
function walkerHide(){cancelAnimationFrame(walkRaf);walkRaf=null;var w=document.getElementById('walker');if(w)w.style.display='none';}
function walkerLoop(){ // while dragging: walk from the label toward the pointer, again and again
  cancelAnimationFrame(walkRaf);
  (function step(){if(!isDragging){walkerHide();return;}var p=document.getElementById('preview-path');if(p)walkerAt(p,(performance.now()%1100)/1100);walkRaf=requestAnimationFrame(step);})();
}
function walkerOnce(lblId){ // after connecting: walk the whole new line once
  var svg=document.getElementById('match-svg');
  if(!FX_OK||getComputedStyle(svg).display==='none'){var seg=document.getElementById('seg-'+matchState[lblId]);if(seg){var r=seg.getBoundingClientRect();tapFx(r.left+r.width/2,r.top+r.height/2);}return;}
  var path=svg.querySelector('path[data-lbl="'+lblId+'"]');if(!path)return;
  cancelAnimationFrame(walkRaf);var t0=performance.now();
  (function step(now){var t=Math.min(1,(now-t0)/800);walkerAt(path,t);if(t<1)walkRaf=requestAnimationFrame(step);else setTimeout(walkerHide,250);})(t0);
}

var VOCAB=[{"w": "染头发", "py": "rǎn tóufa", "en": "to dye one's hair", "c": "v"}, {"w": "染发", "py": "rǎnfà", "en": "to dye hair", "c": "v"}, {"w": "头发", "py": "tóufa", "en": "hair", "c": "v"}, {"w": "画眉毛", "py": "huà méimao", "en": "to draw/pencil in eyebrows", "c": "v"}, {"w": "画眉", "py": "huà méi", "en": "to draw eyebrows", "c": "v"}, {"w": "眉毛", "py": "méimao", "en": "eyebrows", "c": "v"}, {"w": "左眉", "py": "zuǒ méi", "en": "left eyebrow", "c": "c"}, {"w": "美瞳", "py": "měitóng", "en": "coloured contact lenses", "c": "v"}, {"w": "隐形眼镜", "py": "yǐnxíng yǎnjìng", "en": "contact lenses", "c": "c"}, {"w": "造型", "py": "zàoxíng", "en": "look; styling", "c": "v"}, {"w": "变装", "py": "biànzhuāng", "en": "makeover; transformation", "c": "v"}, {"w": "打扮", "py": "dǎban", "en": "to dress up; one's look", "c": "c"}, {"w": "外国人", "py": "wàiguórén", "en": "foreigner", "c": "v"}, {"w": "老外", "py": "lǎowài", "en": "foreigner (colloquial)", "c": "c"}, {"w": "粉丝", "py": "fěnsī", "en": "fans; followers", "c": "p"}, {"w": "认出来", "py": "rèn chūlai", "en": "to recognise (someone)", "c": "v"}, {"w": "认出", "py": "rènchū", "en": "to recognise", "c": "v"}, {"w": "丈母娘", "py": "zhàngmuniáng", "en": "mother-in-law (wife's mother)", "c": "v"}, {"w": "儿子", "py": "érzi", "en": "son", "c": "v"}, {"w": "女儿", "py": "nǚ'ér", "en": "daughter", "c": "v"}, {"w": "小区", "py": "xiǎoqū", "en": "residential neighbourhood", "c": "v"}, {"w": "惊艳", "py": "jīngyàn", "en": "stunning; amazing (looks)", "c": "v"}, {"w": "惊讶", "py": "jīngyà", "en": "surprised", "c": "v"}, {"w": "惊喜", "py": "jīngxǐ", "en": "pleasant surprise", "c": "v"}, {"w": "以假乱真", "py": "yǐ jiǎ luàn zhēn", "en": "to pass off the fake as real", "c": "v"}, {"w": "融入", "py": "róngrù", "en": "to blend in; integrate", "c": "v"}, {"w": "实验", "py": "shíyàn", "en": "experiment", "c": "v"}, {"w": "普通话", "py": "pǔtōnghuà", "en": "Mandarin (standard Chinese)", "c": "c"}, {"w": "口音", "py": "kǒuyīn", "en": "accent", "c": "c"}, {"w": "大连话", "py": "Dàlián huà", "en": "Dalian dialect", "c": "c"}, {"w": "海蛎子味", "py": "hǎilìzi wèi", "en": "“oyster flavour” — a Dalian accent (slang)", "c": "c"}, {"w": "帅", "py": "shuài", "en": "handsome", "c": "c"}, {"w": "年轻", "py": "niánqīng", "en": "young", "c": "c"}, {"w": "高级", "py": "gāojí", "en": "classy; high-end", "c": "c"}, {"w": "显得", "py": "xiǎnde", "en": "to look; appear (+adj.)", "c": "c"}, {"w": "好看", "py": "hǎokàn", "en": "good-looking", "c": "c"}, {"w": "可爱", "py": "kě'ài", "en": "cute", "c": "c"}, {"w": "幸福", "py": "xìngfú", "en": "happy; blessed", "c": "c"}, {"w": "快乐", "py": "kuàilè", "en": "happy; joyful", "c": "c"}, {"w": "一家子", "py": "yì jiāzi", "en": "the whole family", "c": "c"}, {"w": "老公", "py": "lǎogōng", "en": "husband", "c": "c"}, {"w": "妻子", "py": "qīzi", "en": "wife", "c": "c"}, {"w": "逗死我了", "py": "dòu sǐ wǒ le", "en": "that's hilarious (lit. amusing me to death)", "c": "c"}, {"w": "创意", "py": "chuàngyì", "en": "creativity; creative idea", "c": "c"}, {"w": "别说", "py": "biéshuō", "en": "believe it or not; you know what", "c": "c"}, {"w": "肤色", "py": "fūsè", "en": "skin colour", "c": "c"}, {"w": "欧洲人", "py": "Ōuzhōurén", "en": "European (person)", "c": "c"}, {"w": "竟然", "py": "jìngrán", "en": "unexpectedly; actually", "c": "c"}, {"w": "无恶意", "py": "wú èyì", "en": "no offence meant", "c": "c"}, {"w": "听错", "py": "tīngcuò", "en": "to mishear", "c": "c"}, {"w": "下巴", "py": "xiàba", "en": "chin", "c": "c"}, {"w": "漩涡", "py": "xuánwō", "en": "swirl; whirlpool", "c": "c"}, {"w": "眼熟", "py": "yǎnshú", "en": "to look familiar", "c": "c"}, {"w": "安排", "py": "ānpái", "en": "to arrange", "c": "c"}, {"w": "马斯克", "py": "Mǎsīkè", "en": "(Elon) Musk", "c": "c"}, {"w": "费翔", "py": "Fèi Xiáng", "en": "Fei Xiang, a Chinese-American singer", "c": "c"}, {"w": "太6了", "py": "tài liù le", "en": "awesome (slang; “6” sounds like 溜 “smooth”)", "c": "c"}, {"w": "绝了", "py": "jué le", "en": "amazing; incredible (slang)", "c": "c"}, {"w": "表情包", "py": "biǎoqíngbāo", "en": "meme sticker", "c": "p"}, {"w": "表情", "py": "biǎoqíng", "en": "emoji; facial expression", "c": "p"}, {"w": "评论区", "py": "pínglùnqū", "en": "comment section", "c": "p"}, {"w": "评论", "py": "pínglùn", "en": "comment", "c": "p"}, {"w": "弹幕", "py": "dànmù", "en": "danmu — comments that fly across the video", "c": "p"}, {"w": "点赞", "py": "diǎnzàn", "en": "to like (a post)", "c": "p"}, {"w": "回复", "py": "huífù", "en": "reply", "c": "p"}, {"w": "博主", "py": "bózhǔ", "en": "blogger; content creator", "c": "p"}, {"w": "笔记", "py": "bǐjì", "en": "note (a Xiaohongshu post)", "c": "p"}, {"w": "话题标签", "py": "huàtí biāoqiān", "en": "hashtag", "c": "p"}, {"w": "标题", "py": "biāotí", "en": "title", "c": "p"}, {"w": "封面", "py": "fēngmiàn", "en": "cover image", "c": "p"}, {"w": "爆款", "py": "bàokuǎn", "en": "viral hit", "c": "p"}, {"w": "互动", "py": "hùdòng", "en": "interaction", "c": "p"}, {"w": "视频", "py": "shìpín", "en": "video", "c": "p"}, {"w": "体裁", "py": "tǐcái", "en": "genre", "c": "l"}, {"w": "背景", "py": "bèijǐng", "en": "background; orientation", "c": "l"}, {"w": "反应", "py": "fǎnyìng", "en": "reaction", "c": "l"}, {"w": "结构", "py": "jiégòu", "en": "structure", "c": "l"}, {"w": "得体", "py": "détǐ", "en": "appropriate (for the situation)", "c": "l"}, {"w": "真诚", "py": "zhēnchéng", "en": "sincere", "c": "l"}, {"w": "具体", "py": "jùtǐ", "en": "specific", "c": "l"}, {"w": "挑战", "py": "tiǎozhàn", "en": "challenge; to take on a challenge", "c": "p"}, {"w": "留言", "py": "liúyán", "en": "comment; to leave a message", "c": "p"}, {"w": "小助手", "py": "xiǎo zhùshǒu", "en": "little helper; assistant", "c": "v"}, {"w": "上线", "py": "shàngxiàn", "en": "to come online (here: the assistant arrives)", "c": "p"}, {"w": "立体感", "py": "lìtǐgǎn", "en": "three-dimensional look; well-defined features", "c": "c"}, {"w": "挺帅的", "py": "tǐng shuài de", "en": "pretty handsome", "c": "c"}, {"w": "妻管严", "py": "qīguǎnyán", "en": "henpecked husband (joke; pun on 气管炎 “bronchitis”)", "c": "v"}, {"w": "办事办全套", "py": "bànshì bàn quántào", "en": "if you do it, do the whole thing", "c": "v"}, {"w": "伪装失败", "py": "wěizhuāng shībài", "en": "disguise failed", "c": "v"}, {"w": "伪装", "py": "wěizhuāng", "en": "disguise; to disguise", "c": "v"}, {"w": "改造", "py": "gǎizào", "en": "to transform; makeover", "c": "l"}, {"w": "实地", "py": "shídì", "en": "on the spot; in the real setting", "c": "l"}, {"w": "检验", "py": "jiǎnyàn", "en": "to test; to check", "c": "l"}, {"w": "字幕", "py": "zìmù", "en": "subtitles; on-screen text", "c": "p"}, {"w": "点题", "py": "diǎntí", "en": "to state the main point", "c": "l"}, {"w": "引子", "py": "yǐnzi", "en": "opening; hook", "c": "l"}];
var VOCAB_CATS={"v": "视频里的词 From the video", "c": "评论里的词 From the comments", "p": "平台用语 Platform words", "l": "学习用语 Learning terms"};
var GRAMMAR=[{"t": "今天我就……，看看……", "te": "Stating a challenge", "d": "“就”表示下了决心；“看看”后面接想知道的结果。", "de": "就 shows determination; 看看 + clause = to see whether…", "ex": "今天我就把头发染黑，看看家人能不能认出我。"}, {"t": "像 / 不像；看起来像……吗？", "te": "Asking whether it passes", "d": "用来问别人、也用来评价：变了以后像不像。", "de": "Used to ask others, or to judge, whether the new look passes.", "ex": "我看起来像中国人吗？ · 不像，一看就是铁蛋。"}, {"t": "动词 + 得 + 程度", "te": "Verb + 得 + degree", "d": "说明一个动作做得怎么样。", "de": "Describes how well an action is done.", "ex": "中文说得也太溜了吧 · 说得很好"}, {"t": "程度副词放在前面", "te": "Degree adverbs go first", "d": "“很、非常、挺、特别”放在动词或形容词前面。", "de": "很/非常/挺/特别 go before the verb or adjective.", "ex": "别说还真挺帅的 · 我很喜欢（不说“我喜欢很”）"}, {"t": "太……了", "te": "太 … 了 (exclamation)", "d": "表示程度很高，口语里常带感叹。", "de": "Expresses a high degree, usually as an exclamation.", "ex": "这普通话太可以了 · 大连话太6了"}, {"t": "说的对象放在前面", "te": "Topic first", "d": "先说“说的是什么”，再评价它。", "de": "Mention what you are talking about first, then comment on it.", "ex": "中文太好了（不说“太好了中文”）"}, {"t": "显得 + 形容词", "te": "显得 + adjective", "d": "表示“看起来……”。", "de": "“to look / appear …”", "ex": "黑色显得更高级了 · 染了黑头发显得更年轻了"}, {"t": "把 + 东西 + 动词 + 成……", "te": "把 … V + 成 …", "d": "把一样东西变成另一个样子。", "de": "Turn something into something else.", "ex": "把头发染成黑色"}, {"t": "还是", "te": "还是 (still)", "d": "表示情况没有改变。", "de": "The situation has not changed; “still”.", "ex": "还是像老外，头发改变也没用"}, {"t": "连……都……", "te": "连 … 都 … (even …)", "d": "举一个最不可能的例子，意思是“连这个都……”。", "de": "Emphasises an extreme case: “even …”.", "ex": "连家人都没认出他"}, {"t": "认出（来）/ 认不出", "te": "Resultative: 认出 / 认不出", "d": "动词 + 出（来）表示“能认出来”；“认不出”表示做不到。", "de": "Verb + 出(来) = manage to identify; 认不出 = can't recognise.", "ex": "家人能不能认出他？"}];

// ── TAP-A-WORD GLOSSES ───────────────────────────────────────
var VMAP={};VOCAB.forEach(function(v){VMAP[v.w]=v;});
var DMAX=1;Object.keys(DICT).forEach(function(k){if(k.length>DMAX)DMAX=k.length;});VOCAB.forEach(function(v){if(v.w.length>DMAX)DMAX=v.w.length;});if(DMAX>8)DMAX=8;
function getEntry(w){if(VMAP[w])return VMAP[w];var d=DICT[w];if(!d){var vw=typeof VWORDS!=='undefined'&&VWORDS[w];if(vw)return {w:w,py:vw[0],en:vw[1]};var m=S.myWords&&S.myWords[w];return m?{w:w,py:m.py||'',en:m.en||''}:null;}var k=d.indexOf('|');return {w:w,py:d.slice(0,k),en:d.slice(k+1)};}
function hasWord(w){return !!(VMAP[w]||DICT[w]||(typeof VWORDS!=='undefined'&&VWORDS[w])||(S.myWords&&S.myWords[w]));}
var VSKIP='.rw,.px-zone,.folio,#vs-dialog,.vs-entry,.vs-source,.vd-stage,.video-shelf-title,.vt-head,.pg-home,#prac-wb,#prac-tools,#prac-list,#hub-cards .lv-hd,.pg-hd,.hb-unit,.hb-cont,.hb-wk,.mk-tools,.mk-list,.me-rec summary,#wb,.wb-sheet,.fc-btns,.fc-tag,.fc-py,.fc-reveal,.vd-steps,.vd-list,.vd-qk,.vd-pz,#pop,.qk-ring,.rd-known,.td,.bd-ans,.bd-bank,.dc-row,.dc-more,.sh-box,.bd-en,.tw,.wk-weeks,.wk-src,.wk-who,.wk-words,.wk-sh,.wk-hint,.wk-links,.rd-opt,.ch-top,.ch-acts,#s-paste,.me-card,.rd-sp,.rd-tools,.rd-opts,.rd-qk,.rd-fb,.lv-card,.qk-row,.tasknav,#s-games,.pr-prompt .cd-w,.pr-opts,.pr-tile,.pr-deck,.pr-go,.pr-new,.pr-ask,.why-en,.why-tag,.why-box,.mode-btns,.like-bars,.voice-pick,.lp-mini,.u-top,.u-go,.hh-t,#xhs-q,.lp-hint,.fullen-btn,.p-sec,.p-lbl,.unit-name,.unit-k,.unit-all,.units-row,.nc-cover,.en-auto,button:not(.opt):not(.why-opt),a,label,input,textarea,select,script,style,svg,[onclick]:not(.opt),.vw,.en-txt,.en-tog,.en-inline,.danmu-item,.match-lbl,.match-seg,.lk-card,.rp-opt,.check-item,.fmt-opt,.tag-chip,.emo,.fx,#vpop,#tour,.lvbadge,.chip,.task-item,.rep-quote,.f-mine,.sf-val,.nc-text-body,.nc-title,.fbar,#fanbox,.qdots';
var lookupOn=true;try{lookupOn=localStorage.getItem('navcsm-lookup')!=='0';}catch(e){}
var HAN=/[一-鿿]/;
function segText(t){
  var out=[],buf='',i=0;
  while(i<t.length){
    if(!HAN.test(t[i])){buf+=t[i];i++;continue;}
    var hit=null;
    for(var L=Math.min(DMAX,t.length-i);L>=1;L--){var w=t.substr(i,L);if(hasWord(w)){hit=w;break;}}
    if(!hit){buf+=t[i];i++;continue;}
    if(buf){out.push(buf);buf='';}
    out.push({w:hit});i+=hit.length;
  }
  if(buf)out.push(buf);
  return out;
}
function wrapVocab(root){
  if(!lookupOn||!root)return;
  var tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
    if(!n.nodeValue||!HAN.test(n.nodeValue))return NodeFilter.FILTER_REJECT;
    if(VWSEEN.get(n)===n.nodeValue)return NodeFilter.FILTER_REJECT;
    var p=n.parentElement;if(!p||p.closest(VSKIP)){VWSEEN.set(n,n.nodeValue);return NodeFilter.FILTER_REJECT;}
    return NodeFilter.FILTER_ACCEPT;}});
  var nodes=[];while(tw.nextNode())nodes.push(tw.currentNode);
  nodes.forEach(function(n){
    var parts=segText(n.nodeValue);if(parts.length===1&&typeof parts[0]==='string'){VWSEEN.set(n,n.nodeValue);return;}
    var frag=document.createDocumentFragment();
    parts.forEach(function(x){
      if(typeof x==='string'){frag.appendChild(document.createTextNode(x));return;}
      var sp=document.createElement('span');sp.className='vw'+(VMAP[x.w]?' key':'');sp.textContent=x.w;sp.setAttribute('data-w',x.w);
      if(!sp.className.match(/key/)){}frag.appendChild(sp);
    });
    n.parentNode.replaceChild(frag,n);
  });
}
function unwrapVocab(){document.querySelectorAll('.vw').forEach(function(sp){sp.replaceWith(document.createTextNode(sp.textContent));});document.body.normalize();}
var vwTimer=null;
function scheduleWrap(){clearTimeout(vwTimer);vwTimer=setTimeout(function(){wrapVocab(document.querySelector('.g'));wrapVocab(document.getElementById('guide-bubble'));},120);}
function vocabSaved(){return S.vocabSaved||(S.vocabSaved=[]);}
function vocabSeen(){return S.vocabSeen||(S.vocabSeen=[]);}
// Word audio: native-speaker recordings (audio-cmn, CC BY-SA) where available; other words and the
// spoken sentences use a neural Mandarin voice generated offline with the site's own pinyin. Device voice = last resort.
var audTok=0,audCur=null,audUrlCache={},audFull={},AUD_FILE='audio-35ec5741.bin';
var VOICE='f';
try{if(localStorage.getItem('navcsm-voice')==='m')VOICE='m';}catch(e){}
function updateVoiceButtons(){
  document.querySelectorAll('.voice-opt').forEach(function(button){
    var active=button.getAttribute('data-v')===VOICE;
    button.classList.toggle('on',active);
    button.setAttribute('aria-checked',active?'true':'false');
  });
}
function setVoice(voice){
  if(voice!=='f'&&voice!=='m')return;
  if(voice!==VOICE){
    audTok++;
    if(audCur)audCur.pause();
  }
  VOICE=voice;
  try{localStorage.setItem('navcsm-voice',voice);}catch(e){}
  updateVoiceButtons();
}
function rangeBlob(file,range){
  var start=range[0],size=range[1],cacheKey=file+'|'+start+'|'+size;
  if(audUrlCache[cacheKey])return Promise.resolve(audUrlCache[cacheKey]);
  function saveClip(bytes){
    if(bytes.byteLength!==size)throw new Error('Invalid audio range');
    var url=URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'}));
    audUrlCache[cacheKey]=url;
    return url;
  }
  if(audFull[file])return Promise.resolve().then(function(){
    return saveClip(audFull[file].slice(start,start+size));
  });
  return fetch(file,{headers:{Range:'bytes='+start+'-'+(start+size-1)}}).then(function(response){
    if(!response.ok)throw new Error('Audio unavailable');
    return response.arrayBuffer().then(function(bytes){
      if(response.status===206)return saveClip(bytes);
      audFull[file]=bytes;
      return saveClip(bytes.slice(start,start+size));
    });
  });
}
function packedPronunciation(word,voice){
  var extra=EXTRA_PACK&&EXTRA_PACK[voice]&&EXTRA_PACK[voice][word];
  if(Array.isArray(extra))return rangeBlob(EXTRA_PACK.file,extra);
  if(EXTRA_AUD[voice]&&typeof EXTRA_AUD[voice][word]==='string'){
    return Promise.resolve(EXTRA_AUD[voice][word]);
  }
  var offsets=voice==='m'?AUD_M.o:AUD.o;
  var file=voice==='m'?AUD_M_FILE:AUD_FILE;
  var indexes=[['w',AUD.w],['t',AUD.t],['p',AUD.p]];
  for(var i=0;i<indexes.length;i++){
    var prefix=indexes[i][0],index=indexes[i][1][word],range=offsets[prefix+index];
    if(Array.isArray(range))return rangeBlob(file,range);
  }
  return Promise.reject(new Error('No packaged audio for this voice'));
}
function synthesizedPronunciation(word,voice){
  return fetch('./api/pronounce',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({text:word,voice:voice})
  }).then(function(response){
    if(!response.ok||!/^audio\/mpeg/i.test(response.headers.get('Content-Type')||'')){
      throw new Error('Online pronunciation unavailable');
    }
    return response.blob();
  }).then(function(blob){return URL.createObjectURL(blob);});
}
function playPronunciation(url,token,temporary){
  if(token!==audTok){
    if(temporary)URL.revokeObjectURL(url);
    return Promise.resolve();
  }
  var player=new Audio(url);
  audCur=player;
  if(temporary){
    // Keep the audio available until playback has loaded it or failed.
    var release=function(){URL.revokeObjectURL(url);};
    player.addEventListener('loadeddata',release,{once:true});
    player.addEventListener('error',release,{once:true});
    player.addEventListener('pause',release,{once:true});
  }
  return Promise.resolve(player.play()).catch(function(error){
    if(temporary)release();
    throw error;
  });
}
function copyXhsQ(b){var t=document.getElementById('xhs-q').textContent;
  var done=function(){b.textContent='已复制 Copied ✓';setTimeout(function(){b.textContent='复制 Copy';},2500);};
  var fallback=function(){var ta=document.createElement('textarea');ta.value=t;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(ta);ta.select();ta.setSelectionRange(0,t.length);
    var ok=false;try{ok=document.execCommand('copy');}catch(e){}document.body.removeChild(ta);
    if(ok)done();else{var r=document.createRange();r.selectNodeContents(document.getElementById('xhs-q'));var sel=getSelection();sel.removeAllRanges();sel.addRange(r);b.textContent='请长按复制 Hold to copy';}};
  try{if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(done,fallback);return;}}catch(e){}
  fallback();}
function speak(word){
  if(typeof PhraseLab!=='undefined'&&PhraseLab){PhraseLab.stop();if(PhraseLab.isPhrase(word)){PhraseLab.read(word);return Promise.resolve();}}
  word=String(word||'').trim();
  if(!word)return Promise.resolve();
  var token=++audTok,voice=VOICE;
  if(audCur)audCur.pause();
  var sg=guideFor(COURSE);
  if(!sg.byText.has(word))sg=[1,2,3].map(guideFor).find(g=>g.byText.has(word));
  if(sg){
    return sg.clip(word,voice).then(function(src){return playPronunciation(src,token,false);})
      .catch(function(){if(token===audTok)toast('这句配音暂时无法播放。','This sentence is temporarily unavailable.');});
  }
  if(location.protocol==='file:'){
    if(window.WATCH_LOCAL_AUDIO&&WATCH_LOCAL_AUDIO[voice][word]){
      return playPronunciation(WATCH_LOCAL_AUDIO[voice][word],token,false).catch(function(){if(token===audTok)toast('请再点一次播放。','Tap to retry.');});
    }
    if(window.speechSynthesis&&window.SpeechSynthesisUtterance)PhraseLab.read(word);
    else toast('设备没有中文语音，请用本机预览地址打开。','Use the local preview to play the recorded audio.');
    return Promise.resolve();
  }
  return packedPronunciation(word,voice).then(function(url){
    return playPronunciation(url,token,false);
  }).catch(function(){
    if(token!==audTok)return;
    return synthesizedPronunciation(word,voice).then(function(url){
      return playPronunciation(url,token,true);
    });
  }).catch(function(){
    if(token===audTok)toast('这个词的 AI '+(voice==='m'?'男声':'女声')+'暂时不可用。','This word is currently unavailable in the selected AI voice.');
  });
}
function openVocab(sp){
  var w=sp.getAttribute('data-w'),v=getEntry(w);if(!v)return;
  var pop=document.getElementById('vpop');var saved=vocabSaved().indexOf(w)>=0;
  pop.innerHTML='<div class="vp-top"><span class="vp-w">'+esc(w)+'</span>'
    +'<button type="button" class="vp-say" aria-label="读一读 Listen" onclick="speak(\''+w+'\')"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"></path><path d="M15.5 8.5a5 5 0 0 1 0 7"></path></svg></button>'
    +'<button type="button" class="vp-x" aria-label="关闭 Close" onclick="closeVocab()">×</button></div>'
    +'<div class="vp-py">'+esc(v.py)+'</div><div class="vp-en">'+esc(v.en||'—')+'</div>'+(VMAP[w]?'<div class="vp-key">重要词 Key word</div>':'')
    +'<div class="voice-pick vp-voices" role="radiogroup" aria-label="AI 点读声音 AI pronunciation voice"><button type="button" role="radio" class="voice-opt" data-v="f">AI 女声 <i class="en-auto">Female</i></button><button type="button" role="radio" class="voice-opt" data-v="m">AI 男声 <i class="en-auto">Male</i></button></div>'
    +'<div class="vp-act"><button type="button" class="vp-star'+(saved?' on':'')+'" onclick="toggleSaveWord(\''+w+'\',this)">'+(saved?'★ 已加入生词本':'☆ 加入生词本 Save to my words')+'</button>'
    +'<button type="button" class="vp-link" onclick="closeVocab();goVocab()">生词本 My words →</button></div>';
  pop.querySelectorAll('.vp-voices .voice-opt').forEach(function(button){
    button.onclick=function(){setVoice(button.getAttribute('data-v'));speak(w);};
  });
  updateVoiceButtons();
  pop.hidden=false;
  var r=sp.getBoundingClientRect(),pw=Math.min(280,window.innerWidth-24);pop.style.width=pw+'px';
  var left=Math.max(12,Math.min(window.innerWidth-pw-12,r.left+r.width/2-pw/2));
  pop.style.left=left+'px';
  var below=r.bottom+10,ph=pop.offsetHeight;
  pop.style.top=((below+ph>window.innerHeight-8)?Math.max(8,r.top-ph-10):below)+'px';
  document.querySelectorAll('.vw.act').forEach(function(x){x.classList.remove('act');});sp.classList.add('act');
}
function closeVocab(){var p=document.getElementById('vpop');if(p)p.hidden=true;document.querySelectorAll('.vw.act').forEach(function(x){x.classList.remove('act');});}
function toggleSaveWord(w,btn){var L=vocabSaved(),i=L.indexOf(w);if(i>=0){L.splice(i,1);if(S.listenSources)delete S.listenSources[w];}else L.unshift(w);save();
  if(btn){var on=L.indexOf(w)>=0;btn.classList.toggle('on',on);btn.textContent=on?'★ 已加入生词本':'☆ 加入生词本 Save to my words';}
  if(document.getElementById('s-vocab').classList.contains('on'))renderVocab();}
document.addEventListener('click',function(e){
  var sp=e.target.closest&&e.target.closest('.vw');
  if(sp){var op=sp.closest('.opt,.why-opt');
    if(op&&!op.classList.contains('dis')&&!op.disabled){
      if(lpFired){lpFired=false;e.stopPropagation();e.preventDefault();return;}
      closeVocab();return;}            // short tap on an unanswered option = choose the option
    e.stopPropagation();openVocab(sp);return;}
  if(!e.target.closest('#vpop'))closeVocab();
},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeVocab();});
// Long-press a word inside an answer option to see its meaning (a short tap chooses the option).
var lpTimer=null,lpFired=false,lpXY=null;
function lpUsed(){try{return localStorage.getItem('navcsm-lp-used')==='1';}catch(e){return false;}}
function lpClear(){if(lpTimer){clearTimeout(lpTimer);lpTimer=null;}document.querySelectorAll('.lp-press').forEach(function(x){x.classList.remove('lp-press');});}
document.addEventListener('pointerdown',function(e){
  var sp=e.target.closest&&e.target.closest(':is(.opt,.why-opt) .vw');lpClear();lpFired=false;
  if(!sp)return;var op=sp.closest('.opt,.why-opt');if(op.classList.contains('dis')||op.disabled)return;
  lpXY=[e.clientX,e.clientY];sp.classList.add('lp-press');
  lpTimer=setTimeout(function(){lpTimer=null;lpFired=true;sp.classList.remove('lp-press');openVocab(sp);try{localStorage.setItem('navcsm-lp-used','1');}catch(_){}try{navigator.vibrate&&navigator.vibrate(15);}catch(_){}},450);
},true);
document.addEventListener('pointermove',function(e){if(lpTimer&&lpXY&&(Math.abs(e.clientX-lpXY[0])>8||Math.abs(e.clientY-lpXY[1])>8))lpClear();},true);
document.addEventListener('pointerup',lpClear,true);document.addEventListener('pointercancel',lpClear,true);
document.addEventListener('contextmenu',function(e){if(e.target.closest&&e.target.closest(':is(.opt,.why-opt) .vw'))e.preventDefault();},true);
window.addEventListener('scroll',closeVocab,{passive:true});
function setLookup(on){lookupOn=on;try{localStorage.setItem('navcsm-lookup',on?'1':'0');}catch(e){}
  var b=document.getElementById('lookup-btn');if(b){b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');b.querySelector('span').textContent=on?'查词 开':'查词 关';}
  if(on)scheduleWrap();else{closeVocab();unwrapVocab();}}

// ── VOCABULARY & GRAMMAR LIST ─────────────────────────────────
var vocabTab='mine';
function setVocabHome(){vocabTab='mine';goVocab();}
function goVocab(){document.getElementById('lvbadge').textContent='生词本 Vocabulary';renderVocab();show('s-vocab');}
function setVocabTab(t){vocabTab=t;renderVocab();}
function vRowMine(v){
  return '<div class="v-row"><button type="button" class="v-say" aria-label="读 '+esc(v.w)+'" onclick="speak(\''+v.w+'\')">'+esc(v.w)+'</button><div class="v-body"><div class="v-py">'+esc(v.py)+'</div><div class="v-en">'+esc(v.en||'—')+'</div></div>'
   +'<button type="button" class="v-act ok" onclick="vLearned(\''+v.w+'\')">✓ 学会了 <span>Learned</span></button><button type="button" class="v-del" aria-label="删除 Delete" onclick="vDel(\''+v.w+'\')">✕</button></div>'+Study.source(v.w);}
function vLearned(w){dayLearn(w);var L=vocabSaved(),i=L.indexOf(w);if(i>=0)L.splice(i,1);S.learnedW=S.learnedW||[];if(S.learnedW.indexOf(w)<0)S.learnedW.unshift(w);logEv('learned',w);save();renderVocab();toast('学会了「'+w+'」！','Learned: '+w);}
function vDel(w){if(S.listenSources)delete S.listenSources[w];var L=vocabSaved(),i=L.indexOf(w);if(i>=0)L.splice(i,1);save();renderVocab();}
function vBack(w){var i=(S.learnedW||[]).indexOf(w);if(i>=0)S.learnedW.splice(i,1);var L=vocabSaved();if(L.indexOf(w)<0)L.unshift(w);save();renderVocab();}
function vRow(v){var on=vocabSaved().indexOf(v.w)>=0;
  return '<div class="v-row"><button type="button" class="v-say" aria-label="读 '+esc(v.w)+'" onclick="speak(\''+v.w+'\')">'+esc(v.w)+'</button><div class="v-body"><div class="v-py">'+esc(v.py)+'</div><div class="v-en">'+esc(v.en||'—')+'</div></div>'
   +'<button type="button" class="v-star'+(on?' on':'')+'" aria-label="'+(on?'移出生词本':'加入生词本')+'" onclick="toggleSaveWord(\''+v.w+'\')">'+(on?'★':'☆')+'</button></div>';}
function renderVocab(){
  PhraseLab.vocabAction();
  ['mine','all','grammar','spoken'].forEach(function(t){var b=document.getElementById('vt-'+t);b.classList.toggle('on',t===vocabTab);b.setAttribute('aria-selected',t===vocabTab?'true':'false');});
  var h='';
  if(vocabTab==='mine'){
    var saved=vocabSaved().filter(hasWord),lw=(S.learnedW||[]).filter(hasWord);
    h+='<div class="v-sec">★ 我的生词 My words ('+saved.length+')</div>'+(saved.length?saved.map(function(w){return vRowMine(Study.savedEntry(w));}).join(''):'<div class="f-empty">还没有生词。点任何一个词，再点「☆」。<br>No words yet — tap any word, then ☆.</div>')
      +(lw.length?'<details class="v-learned"><summary>✓ 已学会 Learned ('+lw.length+')</summary>'+lw.map(function(w){var v=getEntry(w);return '<div class="v-row"><button type="button" class="v-say" onclick="speak(\''+v.w+'\')">'+esc(v.w)+'</button><div class="v-body"><div class="v-py">'+esc(v.py)+'</div><div class="v-en">'+esc(v.en||'—')+'</div></div><button type="button" class="v-act" onclick="vBack(\''+v.w+'\')">↩ 放回 <span>Put back</span></button></div>';}).join('')+'</details>':'');
  } else if(vocabTab==='all'){
    h+='<div class="v-note">老师挑出来的重要词。点 ☆ 可以加进你的生词本。 Key words picked by your teacher — tap ☆ to add one to your list.</div>';
    Object.keys(VOCAB_CATS).forEach(function(c){var L=VOCAB.filter(function(v){return v.c===c;});h+='<div class="v-sec">'+VOCAB_CATS[c]+' ('+L.length+')</div>'+L.map(vRow).join('');});
  } else if(vocabTab==='spoken'){
    h+=renderSpoken();
  } else {
    h+=GRAMMAR.map(function(g,i){return '<div class="g-card"><div class="g-t"><span class="g-n">'+(i+1)+'</span>'+esc(g.t)+' <span class="dim-en">'+esc(g.te)+'</span></div><div class="g-d" data-en="'+escAttr(g.de)+'">'+esc(g.d)+'</div><div class="g-ex">例 · '+esc(g.ex)+'</div></div>';}).join('');
  }
  document.getElementById('vocab-body').innerHTML=h;
}

// ── GUIDED TOURS (first visit + "?" button) ───────────────────
var TOURS={
 's-units':[
  {sel:'#home-units',cn:'每个单元学一种小红书帖子，单元之间不分先后。点「开始」进入练习。其他单元尚未推出，敬请期待。',en:'Each unit teaches one type of Xiaohongshu post; units can be done in any order. Tap “开始” to enter the practice. Other units are not out yet; stay tuned.'}
 ],
 's-home':[
  {sel:null,cn:'欢迎！这个网站带你一步步学会看懂、发帖、评论小红书。我们花 20 秒看看怎么用。',en:'Welcome! This site takes you step by step to learn to read, post and comment on Xiaohongshu. Let\u0027s take 20 seconds to see how to use it.'},
  {sel:'#home-start',cn:'点这里开始学习，或继续上次的课程。',en:'Start here or pick up where you left off.'},
  {sel:'#en-tbtn',cn:'看不懂的时候，点「EN」，整页都会显示英文。',en:'When you don\u0027t understand, tap “EN” and the whole page will show English.'},
  {sel:'#tabbar',cn:'底部可以切换学习、发现、练习和我的。',en:'At the bottom you can switch between “学习” (Learn), “发现” (Discover), “练习” (Practice) and “我的” (Me).'}
 ],
 hub:[
  {sel:'#hb-cont',cn:'点这里，接着上次的地方学。',en:'Tap here to continue from where you stopped last time.'},
  {sel:'#hub-cards',cn:'课程按顺序排好。点一课，看里面的任务。',en:'The lessons are in order. Tap a lesson to see its tasks.'},
  {sel:'#tabbar',cn:'学习看课程，发现看真实帖子，练习找表达，我的看作品。',en:'Learn, Discover, Practice and Me are always within reach.'},
  {sel:'#en-tbtn',cn:'看不懂的时候，点 EN 显示英文。',en:'When you don\u0027t understand, tap EN to show English.'}
 ],
 's-quiz':[
  {sel:'.qtext',cn:'不认识的字或词，直接点它，就能看到拼音和英文。',en:'For a character or word you don\u0027t know, just tap it to see its pinyin and English.'},
  {sel:'.opts',cn:'先点一个答案，再按下面的「检查」。选项里的词，按住不放就能查意思。',en:'First tap an answer, then press “检查” (Check) below. For a word in an option, press and hold it to see its meaning.'},
  {sel:'.fullen-btn',cn:'实在看不懂，可以打开整句英文。',en:'If you really don\u0027t understand, you can turn on the full English sentences.'}
 ],
 's-l1':[
  {sel:'#video-link-btn',cn:'点这里去小红书看视频。',en:'Tap here to go to Xiaohongshu and watch the video.'},
  {sel:'.login-note',cn:'弹出登录窗口时，点「×」关掉就行，不用登录。',en:'When a login window pops up, tap “×” to close it. You don\u0027t need to log in.'},
  {sel:'#watch-1 .pbtn',cn:'看完一遍回来点这个按钮。接着会有几个引导问题，你可以选择带着问题再看一遍，也可以跳过。',en:'After watching once, come back and tap this button. Then there will be a few guiding questions; you can watch again with the questions, or skip.'}
 ],
 's-staging':[
  {sel:'#match-labels',cn:'先选择一个阶段。标着「可重复」的阶段可以出现不止一次。',en:'First choose a stage. A stage marked “可重复” (can repeat) can appear more than once.'},
  {sel:'#match-segs',cn:'再选择对应的视频片段，把它们配对。选错了可以再点一下取消。',en:'Then choose the matching video clip to pair them. If you chose wrong, tap again to cancel.'},
  {sel:'#stage-check-btn',cn:'全部配好以后，点这里检查。',en:'After pairing everything, tap here to check.'}
 ],
 's-l2':[
  {sel:'#dm-task-banner',cn:'每一轮要找的评论不一样，先读清楚任务。',en:'Each round looks for different comments; read the task clearly first.'},
  {sel:'.speed-ctl',cn:'弹幕太快？拖这个滑块调慢一点。',en:'Danmu too fast? Drag this slider to slow them down.'},
  {sel:'#gloss-btn',cn:'需要的话，可以给弹幕加上英文翻译。',en:'If needed, you can add English translations to the danmu.'},
  {sel:'#dm-btn',cn:'点开始，然后点你要找的弹幕。',en:'Tap start, then tap the danmu you\u0027re looking for.'}
 ],
 's-write':[
  {sel:'#form-feed',cn:'这是视频下的三条真实评论。等会儿在问卷里选一条回复。',en:'These are three real comments under the video. Later, choose one in the form to reply to.'},
  {sel:'#form-link',cn:'点这里打开问卷，写你的评论和回复。',en:'Tap here to open the form and write your comment and reply.'}
 ],
 's-post':[
  {sel:'#fmt-hint',cn:'你要发的是一条视频笔记。下面按阶段写视频的字幕稿。',en:'What you will post is a video note. Below, write the subtitle script of the video by stage.'},
  {sel:'.pf-stage',cn:'按「打招呼 → 动机 → 挑战设定 → 准备 → 挑战过程 → 结果」一段一段写。',en:'Write it section by section following “Greeting → Motivation → Challenge set-up → Preparation → Challenge process → Result”.'},
  {sel:'#post-check-btn',cn:'写好后检查，再复制到班级墙发布。',en:'After writing, check it, then copy it to the class wall to post.'}
 ]
};
var tourState=null;
function toursDone(){try{return JSON.parse(localStorage.getItem('navcsm-tours')||'{}');}catch(e){return {};}}
function markTour(k){var d=toursDone();d[k]=1;try{localStorage.setItem('navcsm-tours',JSON.stringify(d));}catch(e){}}
function maybeTour(id){if(S.quiet||document.querySelector("dialog[open]"))return;if(['s-home','s-hub','s-video-hub','s-discover','s-post'].includes(id))return;var k=(id==='s-hub')?'hub':id;var pg=(typeof PG!=='undefined'&&PG[id])||0,dk=k+(pg?'@'+pg:'');if(!TOURS[k]||toursDone()[dk]||toursDone().all)return;setTimeout(function(){if((document.querySelector('.screen.on')||{}).id===id&&((PG[id]||0)===pg)&&!tourState&&!Study.isOpen()){startTour(k);if(tourState)tourState.dk=dk;}},500);}
function helpTour(){var id=(document.querySelector('.screen.on')||{}).id;var k=(id==='s-hub')?'hub':id;if(TOURS[k])startTour(k);else guideToggle();}
function startTour(k){
  var steps=TOURS[k].filter(function(st){if(!st.sel)return true;var el=document.querySelector(st.sel);return el&&el.offsetParent!==null;});
  if(!steps.length)return;
  if(typeof guideHide==='function')guideHide();closeVocab();
  document.body.classList.add('touring');tourState={k:k,steps:steps,i:0};document.getElementById('tour').hidden=false;renderTour();
}
function skipTours(){markTour('all');endTour();}
function endTour(){document.body.classList.remove('touring');if(tourState)markTour(tourState.dk||tourState.k);tourState=null;document.getElementById('tour').hidden=true;}
function tourGo(d){if(!tourState)return;var n=tourState.i+d;if(n>=tourState.steps.length){endTour();return;}tourState.i=Math.max(0,n);renderTour();}
function renderTour(){
  var st=tourState.steps[tourState.i],n=tourState.steps.length;
  var spot=document.getElementById('tour-spot'),card=document.getElementById('tour-card');
  card.innerHTML='<div class="tc-step">'+(tourState.i+1)+' / '+n+'</div><div class="tc-cn">'+esc(st.cn)+'</div><div class="tc-en">'+esc(st.en)+'</div>'
   +'<div class="tc-btns"><button type="button" class="tc-skip" onclick="skipTours()" title="以后不再自动弹出，可在「使用说明」里重看 · Tips won’t pop up again; replay them from “How it works”">跳过全部 Skip all</button>'
   +(tourState.i?'<button type="button" class="tc-prev" onclick="tourGo(-1)">上一步 Back</button>':'')
   +'<button type="button" class="tc-next" onclick="tourGo(1)">'+(tourState.i===n-1?'开始吧 Let’s start':'下一步 Next')+'</button></div>';
  var el=st.sel&&document.querySelector(st.sel);
  if(el){
    var cw=Math.min(320,window.innerWidth-24);card.style.width=cw+'px';
    var ch=card.offsetHeight,pad=6,gap=12,vh=window.innerHeight;
    // Scroll so the target and the card fit together: card below the target if there is room, else above.
    el.scrollIntoView({block:'center',behavior:'instant'});
    var r=el.getBoundingClientRect(),need=r.height+pad*2+gap+ch;
    if(need<=vh-16){
      var spaceBelow=vh-8-(r.bottom+pad+gap),spaceAbove=r.top-pad-gap-8;
      if(spaceBelow<ch&&spaceAbove<ch){window.scrollBy(0,(r.top-pad-8)-0);r=el.getBoundingClientRect();}
    } else {
      // Tall target: show its top part and put the card at the bottom of the screen.
      window.scrollBy(0,r.top-pad-8);r=el.getBoundingClientRect();
    }
    spot.style.display='block';spot.style.left=(r.left-pad)+'px';spot.style.top=(r.top-pad)+'px';spot.style.width=(r.width+pad*2)+'px';spot.style.height=(r.height+pad*2)+'px';
    card.style.left=Math.max(12,Math.min(window.innerWidth-cw-12,r.left+r.width/2-cw/2))+'px';
    var below=r.bottom+pad+gap,above=r.top-pad-gap-ch;
    card.style.top=(below+ch<=vh-8?below:(above>=8?above:Math.max(8,vh-ch-8)))+'px';
  } else {
    spot.style.display='none';var cw2=Math.min(340,window.innerWidth-24);card.style.width=cw2+'px';
    card.style.left=(window.innerWidth-cw2)/2+'px';card.style.top=Math.max(20,(window.innerHeight-card.offsetHeight)/2)+'px';
  }
  var nb=card.querySelector('.tc-next');if(nb)nb.focus();
}
window.addEventListener('resize',function(){if(tourState)renderTour();});

// ── DUOLINGO-STYLE FEEDBACK ───────────────────────────────────
var fbarTimer=null;
function feedbackBar(ok,title,sub,gain,force){
  if(ok&&/答对|太棒|绝了|听对|全部配对正确/.test(title)&&!force){ollie('yay');return;}
  if(!ok&&/差一点|再想想|再听听/.test(title)&&sub){title=sub;sub='';}
  var b=document.getElementById('fbar');if(!b)return;
  b.className='fbar '+(ok?'fb-ok':'fb-no');ollie(ok?'yay':'toy');
  b.innerHTML='<span class="fb-ic" aria-hidden="true">'+(ok?'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"></path></svg>':'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>')+'</span>'
   +'<span class="fb-txt"><b>'+esc(title)+'</b>'+(sub?'<span>'+esc(sub)+'</span>':'')+'</span>'+(gain&&FANS_ON?'<span class="fb-gain">+'+gain+' 粉丝</span>':'');
  b.hidden=false;void b.offsetWidth;b.classList.add('in');document.body.classList.add('fb-on');
  clearTimeout(fbarTimer);fbarTimer=setTimeout(hideFbar,ok?2200:3000);
}
function hideFbar(){var b=document.getElementById('fbar');if(!b)return;b.classList.remove('in');document.body.classList.remove('fb-on');setTimeout(function(){b.hidden=true;},300);}
// Followers counter is switched off for now; set FANS_ON=true to bring it back.
var FANS_ON=false;
function addFans(n,fromEl){
  if(!n||!FANS_ON)return;S.fans=(S.fans||0)+n;save();updateFans();
  var box=document.getElementById('fanbox');if(!box)return;
  box.classList.remove('bump');void box.offsetWidth;box.classList.add('bump');
  if(FX_OK){var r=box.getBoundingClientRect();var f=fxEl('fx-gain',r.left+r.width/2-16,r.bottom+2);f.textContent='+'+n;
    fxRun(f,[{transform:'translateY(16px)',opacity:0},{transform:'translateY(0)',opacity:1,offset:.3},{transform:'translateY(-8px)',opacity:0}],1100);}
}
function burstAt(el,ok){
  if(!FX_OK||!el)return;var r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  var cols=ok?['#436139','#95B989','#D48846','#E8BF9C']:['#B0512C','#E8B7A3'];
  for(var i=0;i<(ok?16:6);i++){var e=fxEl('fx-conf',x,y);e.style.background=cols[i%cols.length];var a=Math.random()*Math.PI*2,d=rnd(40,ok?110:50);
    fxRun(e,[{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate('+Math.cos(a)*d+'px,'+Math.sin(a)*d+'px) rotate('+rnd(-360,360)+'deg)',opacity:0}],rnd(600,900));}
}
function animEl(el,cls){if(!el)return;el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);setTimeout(function(){el.classList.remove(cls);},700);}

// ── PWA: offline cache + "install" button ─────────────────────
var deferredInstall=null;
function isStandalone(){return (window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;}
function isIOS(){return /iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);}
function showInstallBtn(){var b=document.getElementById('install-btn');if(b&&!isStandalone()&&/^https?:/.test(location.protocol))b.hidden=false;}
if('serviceWorker' in navigator&&/^https?:/.test(location.protocol)){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){});});}
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferredInstall=e;showInstallBtn();});
window.addEventListener('appinstalled',function(){var b=document.getElementById('install-btn');if(b)b.hidden=true;guideSay('happy','装好了！以后从手机桌面打开就行。','Installed! From now on, open it from your phone\u0027s home screen.',5000);});
if(isIOS())showInstallBtn();
function installApp(){
  if(deferredInstall){deferredInstall.prompt();deferredInstall.userChoice.finally(function(){deferredInstall=null;});return;}
  if(isIOS())guideSay('think','用 Safari 打开这个网页，点下面的「分享」按钮，再点「添加到主屏幕」。','Open this page in Safari, tap the Share button, then “Add to Home Screen”.',9000);
  else guideSay('think','在浏览器菜单里找「安装应用」或「添加到主屏幕」。','In your browser menu, choose “Install app” or “Add to Home screen”.',8000);
}

var SPOKEN=[{"s": "你们留言都说……", "b": "很多观众在评论里说……", "en": "You all said in the comments…", "use": "用观众的话开头，拉近和粉丝的距离。", "ex": "你们留言都说，我中文太好了。", "src": "视频 · 引出话题"}, {"s": "今天我就……，看看……", "b": "今天我决定……，看一下……", "en": "Today I\u0027m going to…, and see whether…", "use": "说出挑战；“就”带着说做就做的决心。", "ex": "今天我就把头发染黑，看看家人能不能认出我。", "src": "视频 · 挑战设定"}, {"s": "……上线", "b": "……来了，开始工作了", "en": "… is online (here and ready)", "use": "借网络说法做转场，轻松好玩。", "ex": "小助手上线！", "src": "视频 · 挑战设定"}, {"s": "挺……的", "b": "很……", "en": "pretty / quite …", "use": "口语里评价，比“很”更口语、语气更软。", "ex": "挺帅的。挺好看的。", "src": "视频 · 改造过程"}, {"s": "办事办全套", "b": "做事情要做完整", "en": "if you do it, do the whole thing", "use": "四字的口语说法，带点幽默。", "ex": "头发都染了，眉毛也画上吧，办事办全套嘛！", "src": "视频 · 改造过程"}, {"s": "看起来像……吗？", "b": "外表和……相似吗？", "en": "Do I look like…?", "use": "请别人判断，引出“像 / 不像”。", "ex": "我看起来像中国人吗？", "src": "视频 · 实地检验"}, {"s": "也太……了吧", "b": "非常……", "en": "so …! / way too …!", "use": "很夸张地说“太……了”，评论区特别常见。", "ex": "中文说得也太溜了吧！", "src": "评论区"}, {"s": "别说，还真……", "b": "确实……（没想到）", "en": "you know what, it really is…", "use": "先有点怀疑，后来承认。", "ex": "别说，还真挺帅的。", "src": "评论区"}, {"s": "……死我了", "b": "让我非常……", "en": "… me to death (so funny / so …)", "use": "夸张地说自己的感受。", "ex": "逗死我了！笑死我了！", "src": "评论区"}];
var spQ=null;
function renderSpoken(){
  var h='<div class="v-note" data-en="Spoken language is often different from the textbook. These sentence patterns all come from the video and the comment section. Tap 🔊 to listen.">口语和课本常常不一样。这些句式都来自视频和评论区，点 🔊 听一听。</div>';
  h+='<div class="sp-quiz" id="sp-quiz">'+spQuizHtml()+'</div>';
  h+=SPOKEN.map(function(p,i){
    return '<div class="sp-card"><div class="sp-top"><button type="button" class="sp-say" aria-label="听 '+esc(p.s)+'" onclick="speak(SPOKEN['+i+'].ex)">🔊</button><div class="sp-s">'+esc(p.s)+'</div><span class="sp-src">'+esc(p.src)+'</span></div>'
      +'<div class="sp-row"><span class="sp-k">课本说法</span>'+esc(p.b)+'</div>'
      +'<div class="sp-row"><span class="sp-k">怎么用</span><span data-en="'+escAttr(p.en)+'">'+esc(p.use)+'</span></div>'
      +'<div class="sp-ex">例 · '+esc(p.ex)+'</div></div>';
  }).join('');
  return h;
}
function spQuizHtml(){
  if(!spQ)return '<div class="sp-q-t">听力小练习 <span class="dim-en">Listening practice</span></div><div class="sp-q-d">听一句话，选出里面用了哪个口语句式。</div><button type="button" class="pbtn sp-start" onclick="spNew()">🔊 开始 Start</button>';
  var h='<div class="sp-q-t">第 '+spQ.n+' 题 · 听到的是哪个句式？ <span class="en-auto">Which pattern did you hear?</span></div><button type="button" class="sbtn sp-replay" onclick="speak(SPOKEN['+spQ.ans+'].ex)">🔊 再听一遍 Listen again</button><div class="sp-opts">';
  h+=spQ.opts.map(function(o){var cls='sp-opt'+(spQ.picked!==null?(o===spQ.ans?' ok':(o===spQ.picked?' no':'')):'');return '<button type="button" class="'+cls+'" onclick="spPick('+o+',this)"'+(spQ.picked!==null?' disabled':'')+'>'+esc(SPOKEN[o].s)+'</button>';}).join('');
  h+='</div>';
  if(spQ.picked!==null)h+='<div class="sp-fb">原句 Original：'+esc(SPOKEN[spQ.ans].ex)+'</div><button type="button" class="pbtn" onclick="spNew()">下一题 Next →</button>';
  return h;
}
function spNew(){
  var n=spQ?spQ.n+1:1,ans=Math.floor(Math.random()*SPOKEN.length),opts=[ans];
  while(opts.length<3){var r=Math.floor(Math.random()*SPOKEN.length);if(opts.indexOf(r)<0)opts.push(r);}
  opts.sort(function(){return Math.random()-.5;});
  spQ={n:n,ans:ans,opts:opts,picked:null};
  document.getElementById('sp-quiz').innerHTML=spQuizHtml();speak(SPOKEN[ans].ex);
}
function spPick(o,btn){
  if(!spQ||spQ.picked!==null)return;spQ.picked=o;var ok=o===spQ.ans;fxJudge(ok);
  document.getElementById('sp-quiz').innerHTML=spQuizHtml();
  if(ok){addFans(5);feedbackBar(true,'听对了！','Correct!',5);}else feedbackBar(false,'再听听看 Listen again','正确答案 Answer：'+SPOKEN[spQ.ans].s);
}
function goSpoken(){vocabTab='spoken';goVocab();}

// ── ENGLISH HINTS (hidden by default) ─────────────────────────
var showEn=false;try{showEn=localStorage.getItem('navcsm-en')==='1';}catch(e){}
var EN_SPLIT_SEL='button,.chip,.inslbl,.pf-label,.watch-n,.dim-title,.sec-title,.ws,label,.pr-ask,.gm-opt-l,.wb-ph,.wb-cap,.wb-plan-h,.pr-new,.pr-done-t,.pr-next,.sec-sub,.pf-hint,.tc-body,.pg-hd,.hb-unit,.units-sub,.pr-sheet small,.wb-nexthint,.dc-more,.fc-exh,.fc-reveal,.fc-tag,.wb-cnt,p,h1,h2,h3,h4,li,.hint,.note';
var EN_SPLIT_SKIP='.rw,.px-zone,.folio,#vs-dialog,.vs-entry,.vs-source,#vpop,.danmu-wrap,.lk-card,.v-row,.sp-card,.en-auto,.en-txt,.en-tog,.tbar-btn,.vw,.sc-zh,.rd-msg,.f-text,.opt,.pr-opt,.mt4-b,.bd-t,.cd-w,.cd-en,.fc-w,.fc-zh,.fc-mean,.wk-text,.mode-q,textarea,input,.ps-a,.pr-line,.pr-ex,.pr-tf-en,.bd-en,.sc-en,.lk-b,.f-body,.rp-opt';
var EN_TONE=/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/;
var ENSEEN=new WeakMap(),TXSEEN=new WeakMap(),SPSEEN=new WeakMap(),VWSEEN=new WeakMap();   // perf: remember what has already been scanned, so repeat scans skip it
function splitAll(root){var tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];while(tw.nextNode())nodes.push(tw.currentNode);
  nodes.forEach(function(n){var pe=n.parentNode;var nv0=n.nodeValue;if(TXSEEN.get(n)===nv0)return;TXSEEN.set(n,nv0);if(!pe||!pe.closest||pe.closest(EN_SPLIT_SKIP+',script,style,svg,.en-x,#tour'))return;
    var t=n.nodeValue;if(!/[A-Za-z]{2}/.test(t)||!/[一-鿿]/.test(t))return;
    var m=t.match(/^([\s\S]*[一-鿿）」』！？。：…])[\s·—\-:：/]*([A-Z][^一-鿿]*?)(\s*[→›▸]?\s*)$/);if(!m||EN_TONE.test(m[2])||!/[A-Za-z]{2}/.test(m[2]))return;
    var sp=document.createElement('span');sp.className='en-x';sp.textContent=' '+m[2];var f=document.createDocumentFragment();f.appendChild(document.createTextNode(m[1]));f.appendChild(sp);if(m[3])f.appendChild(document.createTextNode(m[3]));pe.replaceChild(f,n);});}
function enMark(root){root=root||document.body;splitEn(root);splitAll(root);
  root.querySelectorAll('span,i,small,em').forEach(function(el){if(el.classList.contains('en-x')||el.classList.contains('en-auto')||el.children.length)return;var sg=el.textContent+'|'+(el.parentElement?el.parentElement.textContent.length:0);if(SPSEEN.get(el)===sg)return;SPSEEN.set(el,sg);if(el.closest(EN_SPLIT_SKIP))return;
    var t=el.textContent.trim();if(!/[A-Za-z]{2,}/.test(t)||/[一-鿿]/.test(t)||EN_TONE.test(t))return;if(!/^[A-Z(“"]/.test(t)&&!/^\d+-day/.test(t)&&!(/^(I|SMALL|EM)$/.test(el.tagName)&&/^[a-z][a-z ·'\-]{2,}$/.test(t)))return;
    var p=el.parentElement;if(!p||!/[一-鿿]/.test(p.textContent))return;el.classList.add('en-x');});}
var enMarkT=null;function enMarkSoon(){clearTimeout(enMarkT);enMarkT=setTimeout(function(){enMark(document.body);olTipScanSoon();if(typeof enBtnCheck==='function')enBtnCheck();},90);}
function splitEn(root){
  (root||document).querySelectorAll(EN_SPLIT_SEL).forEach(function(el){
    var sg=el.textContent;if(ENSEEN.get(el)===sg)return;
    if(el.closest(EN_SPLIT_SKIP)){ENSEEN.set(el,sg);return;}
    var tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];while(tw.nextNode())nodes.push(tw.currentNode);
    nodes.forEach(function(n){
      if(!n.parentNode||n.parentNode.closest(EN_SPLIT_SKIP))return;
      var t=n.nodeValue,m=t.match(/^([\s\S]*[一-鿿）」』！？。：…])[\s·—\-:：/]*([A-Z][^一-鿿]*?)(\s*[→›▸]?\s*)$/);
      if(!m)return;m[1]=m[1]+' ';
      var sp=document.createElement('span');sp.className='en-auto';sp.textContent=m[2];
      var frag=document.createDocumentFragment();frag.appendChild(document.createTextNode(m[1]));frag.appendChild(sp);if(m[3])frag.appendChild(document.createTextNode(m[3]));
      n.parentNode.replaceChild(frag,n);
    });
    ENSEEN.set(el,el.textContent);
  });
}
function setShowEn(on){showEn=on;try{localStorage.setItem('navcsm-en',on?'1':'0');}catch(e){}
  document.body.classList.toggle('show-en',on);
  var b=document.getElementById('en-btn');if(b){b.setAttribute('aria-pressed',on?'true':'false');b.setAttribute('aria-checked',on?'true':'false');b.classList.toggle('on',on);}
  var tb=document.getElementById('en-tbtn');if(tb){tb.classList.toggle('on',on);tb.setAttribute('aria-pressed',on?'true':'false');}}

// ── BOTTOM TAB BAR (like most mobile apps) ────────────────────
var TAB_SCREENS=['s-home','s-units','s-hub','s-vocab','s-report'];
function updateTabbar(id){
  document.body.classList.add('tabbar-on');
  var sc=document.getElementById(id);document.body.classList.toggle('task-on',!!(sc&&sc.classList.contains('task-scr')));
  var hid=(['s-discover','s-video','s-chall','s-weekly'].includes(id)&&(id==='s-discover'||discoveryParent==='s-discover'))?'s-discover':id==='s-report'?'s-report':(['s-prac','s-vocab','s-paste'].indexOf(id)>=0?'s-prac':'s-hub');renderTaskNav(id);document.querySelectorAll('#tabbar .tab').forEach(function(t){var a=t.getAttribute('data-scr')===hid;t.classList.toggle('on',a);if(a)t.setAttribute('aria-current','page');else t.removeAttribute('aria-current');});
}

// ── LESSON 1 · WORD GAMES (连连看 / 钓鱼 / 黄金矿工) ─────────────
var SITE_WORDS=[['小红书','Xiǎohóngshū','Xiaohongshu (RED)'],['笔记','bǐjì','a post (on Xiaohongshu)'],['发帖','fātiě','to make a post'],['发布','fābù','to publish'],
 ['点赞','diǎnzàn','to like (a post)'],['收藏','shōucáng','to save; to bookmark'],['评论','pínglùn','comment; to comment'],['评论区','pínglùnqū','comment section'],
 ['回复','huífù','to reply'],['留言','liúyán','to leave a comment'],['关注','guānzhù','to follow'],['粉丝','fěnsī','followers; fans'],['博主','bózhǔ','blogger; creator'],
 ['网友','wǎngyǒu','internet users'],['弹幕','dànmù','bullet comments'],['标题','biāotí','title'],['封面','fēngmiàn','cover image'],['话题','huàtí','topic; hashtag'],
 ['标签','biāoqiān','tag'],['分享','fēnxiǎng','to share'],['刷','shuā','to browse (a feed): 刷小红书 = browse Xiaohongshu'],['表情包','biǎoqíngbāo','stickers; meme images'],['挑战','tiǎozhàn','challenge'],['惊艳','jīngyàn','stunning']];
var GAMES=[{k:'match',e:'🀄',n:'连连看',en:'Match pairs',d:'中文和意思配成对，越快越好。',den:'Match each word with its meaning, as fast as you can.',c:'#D28440',bg:'#F7F1ED'},
  {k:'fish',e:'🎣',n:'钓鱼',en:'Go fishing',d:'看提示，点对的那条鱼。',den:'Read the clue and tap the right fish.',c:'#5C949C',bg:'#F8F2EE'},
  {k:'gold',e:'⛏️',n:'黄金矿工',en:'Gold miner',d:'钩子摆到对的金块时，点屏幕放钩！',den:'Tap to drop the hook when it points at the right nugget!',c:'#AD6729',bg:'#F5EDE7'}];
var gmSrc='all',gmClue='en',gm=null;
function gmPool(){var a=[];if(gmSrc==='mine'){vocabSaved().forEach(function(w){var e=getEntry(w);if(e&&e.en)a.push({zh:w,py:e.py||'',en:e.en});});if(a.length>=6)return a;L1_WORDS.forEach(function(w){if(a.length<8)a.push({zh:w[0],py:w[1],en:w[2]});});return a;}if(gmSrc!=='site')L1_WORDS.forEach(function(w){a.push({zh:w[0],py:w[1],en:w[2]});});if(gmSrc!=='video')SITE_WORDS.forEach(function(w){a.push({zh:w[0],py:w[1],en:w[2]});});return a;}
function gmShort(en){return String(en).replace(/\s*\([^)]*\)/g,'').split(';')[0].trim();}
function gmStore(){return S.games||(S.games={});}
function goGames(){setLvBadge(0);gmStop();gmHome();show('s-games');}
function gmSeg(id,cur,list,fn){document.getElementById(id).innerHTML=list.map(function(o){return '<button type="button" role="radio" aria-checked="'+(cur===o[0])+'" class="'+(cur===o[0]?'on':'')+'" onclick="'+fn+'(\''+o[0]+'\')">'+o[1]+'<span>'+o[2]+'</span></button>';}).join('');}
function gmSetSrc(v){gmSrc=v;gmHome();}
function gmSetClue(v){gmClue=v;gmHome();}
function gmHome(){
  document.getElementById('gm-play').hidden=true;document.getElementById('gm-end').hidden=true;document.getElementById('gm-home').hidden=false;
  var srcs=[['video','视频里的词','Video'],['site','小红书常用词','Platform'],['all','全部','All']];if(vocabSaved().length>=4)srcs.push(['mine','我的生词','My words']);else if(gmSrc==='mine')gmSrc='all';
  gmSeg('gm-src',gmSrc,srcs,'gmSetSrc');
  gmSeg('gm-clue',gmClue,[['en','看英文','English'],['listen','听发音','Listen']],'gmSetClue');
  var st=gmStore();
  document.getElementById('gm-list').innerHTML=GAMES.map(function(g){var b=st[g.k];
    var best=b?(g.k==='match'?'最快 Best '+b+' 秒 s':'最高 Best '+b+' 分 pts'):'还没玩过 New';
    return '<button type="button" class="gm-card" style="--c:'+g.c+';--bg:'+g.bg+'" onclick="gmStart(\''+g.k+'\')"><span class="gm-emo">'+g.e+'</span><span class="gm-tx"><b>'+g.n+' <i>'+g.en+'</i></b><em>'+best+'</em></span><span class="gm-play">▶</span></button>';}).join('')
    +'<button type="button" class="sbtn pr-skip" onclick="taskStep(1)">下一步：Lesson 2 理解题 <span>Next: Lesson 2</span> ›</button>';
}
function gmStop(){if(!gm)return;if(gm.raf)cancelAnimationFrame(gm.raf);if(gm.tick)clearInterval(gm.tick);(gm.tos||[]).forEach(clearTimeout);gm.dead=true;gm=null;}
function gmLater(fn,ms){if(!gm)return;var g=gm,t=setTimeout(function(){if(gm===g&&!g.dead)fn();},ms);g.tos.push(t);}
function gmQuit(){gmStop();gmHome();}
function gmStart(k){gmStop();gm={kind:k,score:0,seen:[],tos:[]};
  document.getElementById('gm-home').hidden=true;document.getElementById('gm-end').hidden=true;document.getElementById('gm-play').hidden=false;
  document.getElementById('gm-score').textContent='';
  if(k==='match')matchStart();else if(k==='fish')fishStart();else goldStart();window.scrollTo(0,0);}
function gmSeen(w){if(gm&&gm.seen.indexOf(w)<0)gm.seen.push(w);}
function gmPrompt(w){var p=document.getElementById('gm-prompt');gmSeen(w);
  if(gmClue==='listen'){p.innerHTML='<button type="button" class="gm-say" onclick="speak(gm.tgt.zh)">🔊 <b>再听一遍</b><small>Listen again</small></button>';speak(w.zh);}
  else p.innerHTML='<small>找到 Find</small><b>'+esc(gmShort(w.en))+'</b>';}
function gmFlash(html,ok){var st=document.getElementById('gm-flash');if(!st)return;st.innerHTML=html;st.className='gm-flash on '+(ok?'ok':'no');gmLater(function(){st.className='gm-flash';},1300);}
function gmEnd(o){var st=gmStore(),k=gm.kind,old=st[k],nb=old==null||(k==='match'?o.val<old:o.val>old);if(nb)st[k]=o.val;
  logEv('game',k+' '+o.val);var xp=o.xp||0,d=prToday();d.xp+=xp;S.xp=(S.xp||0)+xp;prBumpStreak();S.gamesDone=true;save();renderHub();
  var seen=gm.seen.slice();gmStop();
  document.getElementById('gm-play').hidden=true;var e=document.getElementById('gm-end');e.hidden=false;
  e.innerHTML='<div class="gm-done"><div class="gm-big">'+o.emo+'</div><div class="gm-dt">'+o.t+' <span>'+o.ten+'</span></div>'+(nb&&old!=null?'<div class="gm-nb">🏆 新纪录！ New best!</div>':'')
    +todayHtml()+'<div class="pr-stats">'+o.stats.map(function(x){return '<div class="pr-tile"><b>'+x[0]+'</b><span>'+x[1]+'</span></div>';}).join('')+'<div class="pr-tile"><b>+'+xp+'</b><span>⭐ 星星</span></div></div>'
    +(seen.length?'<div class="gm-words"><div class="gm-wh">这一局的词 <span>Words in this game</span></div>'+seen.map(function(w){return '<button type="button" class="gm-w" onclick="speak(\''+w.zh+'\')"><b>'+esc(w.zh)+'</b><i>'+esc(w.py)+'</i><small>'+esc(w.en)+'</small><span>🔊</span></button>';}).join('')+'</div>':'')
    +'<button type="button" class="pbtn" onclick="gmStart(\''+k+'\')">再玩一次 Play again →</button>'
    +'<button type="button" class="sbtn" style="width:100%;margin-top:8px" onclick="gmHome()">换个游戏 Other games</button></div>';
  fxJudge(true);window.scrollTo(0,0);}

// 连连看 Match pairs
function matchStart(){var pool=shuffle(gmPool()).slice(0,6),tiles=[];gm.pairs=pool;gm.left=pool.length;gm.miss=0;gm.t0=Date.now();gm.sel=null;
  pool.forEach(function(w,i){gmSeen(w);tiles.push({i:i,t:'zh',s:w.zh});tiles.push({i:i,t:'en',s:gmClue==='listen'?'🔊':gmShort(w.en)});});
  shuffle(tiles);
  document.getElementById('gm-prompt').innerHTML='<small>配对 Match</small><b>'+(gmClue==='listen'?'中文 ↔ 发音':'中文 ↔ English')+'</b>';
  document.getElementById('gm-stage').innerHTML='<div class="mt-grid">'+tiles.map(function(x){return '<button type="button" class="mt-tile '+x.t+(gmClue==='listen'&&x.t==='en'?' snd':'')+'" data-i="'+x.i+'" data-t="'+x.t+'" onclick="mtTap(this)">'+esc(x.s)+'</button>';}).join('')+'</div>';
  var sc=document.getElementById('gm-score');sc.textContent='⏱ 0';gm.tick=setInterval(function(){if(gm)sc.textContent='⏱ '+Math.round((Date.now()-gm.t0)/1000);},500);}
function mtTap(b){if(!gm||b.classList.contains('gone'))return;var w=gm.pairs[+b.dataset.i];
  if(gmClue==='listen'?b.dataset.t==='en':b.dataset.t==='zh')speak(w.zh);
  if(!gm.sel){gm.sel=b;b.classList.add('sel');return;}
  if(gm.sel===b){b.classList.remove('sel');gm.sel=null;return;}
  var a=gm.sel;gm.sel=null;a.classList.remove('sel');
  if(a.dataset.i===b.dataset.i&&a.dataset.t!==b.dataset.t){a.classList.add('gone');b.classList.add('gone');playJudge(true);gm.left--;
    if(!gm.left)gmLater(function(){var secs=Math.round((Date.now()-gm.t0)/1000),stars=gm.miss<=1&&secs<=45?3:gm.miss<=4?2:1;
      gmEnd({emo:['','⭐','⭐⭐','⭐⭐⭐'][stars],t:'全部配对！',ten:'All matched!',val:secs,xp:stars*10,stats:[[secs+'s','⏱ 用时<i>Time</i>'],[gm.miss,'❌ 错误<i>Mistakes</i>']]});},450);}
  else{gm.miss++;playJudge(false);[a,b].forEach(function(x){x.classList.add('shk');setTimeout(function(){x.classList.remove('shk');},420);});}}

// 钓鱼 Go fishing
var FISH_C=['#D2833D','#DE8460','#50843E','#BC96A0'];
function fishStart(){gm.round=0;gm.total=8;gm.lives=3;gm.ok=0;gm.words=shuffle(gmPool());fishNext();}
function fishHud(){document.getElementById('gm-score').innerHTML='<span class="gm-hearts">'+'❤️'.repeat(Math.max(0,gm.lives))+'<i>'+'🤍'.repeat(3-Math.max(0,gm.lives))+'</i></span>';}
function fishNext(){if(!gm)return;if(gm.round>=gm.total||gm.lives<=0)return fishDone();
  var tgt=gm.words[gm.round%gm.words.length];gm.tgt=tgt;gm.round++;gm.lock=false;
  var ds=shuffle(gmPool().filter(function(w){return w.zh!==tgt.zh;})).slice(0,3),fish=shuffle([tgt].concat(ds));
  var h='<div class="pond" id="pond"><div class="pond-wave"></div><div class="gm-flash" id="gm-flash"></div><div class="pond-n">'+gm.round+' / '+gm.total+'</div>';
  fish.forEach(function(w,k){var dir=k%2?'l':'r',dur=(8+Math.random()*4).toFixed(1),del=(-Math.random()*dur).toFixed(1);
    h+='<button type="button" class="fish '+dir+'" style="top:'+(16+k*20)+'%;animation-duration:'+dur+'s;animation-delay:'+del+'s;--fc:'+FISH_C[k]+'" data-zh="'+escAttr(w.zh)+'" onclick="fishTap(this)"><span class="fish-b">'+esc(w.zh)+'</span></button>';});
  document.getElementById('gm-stage').innerHTML=h+'<div class="sand"></div></div>';fishHud();gmPrompt(tgt);}
function fishTap(b){if(!gm||gm.lock||b.classList.contains('flee'))return;var zh=b.getAttribute('data-zh'),pond=document.getElementById('pond');
  var pr=pond.getBoundingClientRect(),br=b.getBoundingClientRect();
  if(zh===gm.tgt.zh){gm.lock=true;gm.ok++;gm.score+=10;playJudge(true);speak(zh);
    b.style.left=(br.left-pr.left)+'px';b.style.animation='none';b.classList.add('caught');
    var ln=document.createElement('div');ln.className='fline';ln.style.left=(br.left-pr.left+br.width/2)+'px';ln.style.height=(br.top-pr.top+10)+'px';pond.appendChild(ln);
    requestAnimationFrame(function(){b.style.top='-90px';ln.style.height='0px';});
    gmFlash('🎣 '+esc(gm.tgt.zh)+' <i>'+esc(gm.tgt.py)+'</i> = '+esc(gmShort(gm.tgt.en)),true);gmLater(fishNext,1300);}
  else{var w=gmPool().filter(function(x){return x.zh===zh;})[0];gm.lives--;fishHud();playJudge(false);b.classList.add('flee');
    if(w){gmSeen(w);gmFlash('「'+esc(w.zh)+'」= '+esc(gmShort(w.en)),false);}
    if(gm.lives<=0){gm.lock=true;gmLater(fishDone,1200);}}}
function fishDone(){if(!gm)return;gmEnd({emo:gm.lives>0?'🐟🎉':'🎣',t:gm.lives>0?'钓完啦！':'鱼跑了……',ten:gm.lives>0?'Great catch!':'The fish got away…',val:gm.score,xp:gm.ok*3,
  stats:[[gm.ok+'/'+gm.total,'🐟 钓到<i>Caught</i>'],[gm.score,'💰 分数<i>Points</i>']]});}

// 黄金矿工 Gold miner
function goldStart(){gm.time=60;gm.ok=0;gm.words=shuffle(gmPool());gm.wi=0;gm.state='swing';gm.t=0;gm.ang=0;gm.len=34;gm.hook=null;
  document.getElementById('gm-stage').innerHTML='<div class="mine" id="mine" onclick="goldDrop()"><div class="mine-sky"><span class="miner">🧑‍🔧</span></div><div class="gm-flash" id="gm-flash"></div>'
    +'<div class="claw-line" id="claw-line"></div><div class="claw" id="claw"></div><div id="nuggets"></div></div><button type="button" class="pbtn gold-btn" onclick="goldDrop()">⬇ 放钩 <span>Drop the hook</span></button>';
  goldNext();goldHud();
  gm.tick=setInterval(function(){if(!gm)return;gm.time--;goldHud();if(gm.time<=0)goldDone();},1000);
  gm.raf=requestAnimationFrame(goldLoop);}
function goldHud(){document.getElementById('gm-score').innerHTML='⏱ '+Math.max(0,gm.time)+' · 💰 '+gm.score;}
function goldNext(){var tgt=gm.words[gm.wi++%gm.words.length];gm.tgt=tgt;
  var ds=shuffle(gmPool().filter(function(w){return w.zh!==tgt.zh;})).slice(0,4),all=shuffle([tgt].concat(ds));
  var m=document.getElementById('mine'),W=m.clientWidth,H=m.clientHeight,ns=[];
  var cx=W/2,cy=48,n=all.length,span=110,step=span/n;
  all.forEach(function(w,i){var r=22+Math.min(4,w.zh.length)*6,ang=(-span/2+step*(i+.5)+(Math.random()-.5)*step*.25)*Math.PI/180;
    var maxD=Math.min((H-r-10-cy)/Math.cos(ang),(Math.abs(Math.sin(ang))>.01?(W/2-r-6)/Math.abs(Math.sin(ang)):1e9)),minD=Math.max(150,r/Math.sin(step*.5*Math.PI/180)+6);
    var d=Math.min(maxD,minD+Math.random()*Math.max(0,maxD-minD));
    ns.push({w:w,x:cx+d*Math.sin(ang),y:cy+d*Math.cos(ang),r:r,ok:w.zh===tgt.zh});});
  gm.ns=ns;document.getElementById('nuggets').innerHTML=ns.map(function(n,i){return '<div class="nug" id="nug'+i+'" style="left:'+(n.x-n.r)+'px;top:'+(n.y-n.r)+'px;width:'+2*n.r+'px;height:'+2*n.r+'px"><span>'+esc(n.w.zh)+'</span></div>';}).join('');
  gmPrompt(tgt);}
function goldTip(){var m=document.getElementById('mine');return {x:m.clientWidth/2+gm.len*Math.sin(gm.ang*Math.PI/180),y:48+gm.len*Math.cos(gm.ang*Math.PI/180),W:m.clientWidth,H:m.clientHeight};}
function goldLoop(){if(!gm||gm.kind!=='gold'||gm.dead)return;var tip;
  if(gm.state==='swing'){gm.t+=0.026;gm.ang=Math.sin(gm.t)*62;}
  else if(gm.state==='drop'){gm.len+=7;tip=goldTip();
    for(var i=0;i<gm.ns.length;i++){var n=gm.ns[i];if(!n.gone&&Math.hypot(n.x-tip.x,n.y-tip.y)<n.r+6){gm.hook=n;n.el=document.getElementById('nug'+i);n.gone=true;if(!n.ok)n.el.classList.add('rock');gm.state='pull';break;}}
    if(tip.x<0||tip.x>tip.W||tip.y>tip.H-6)gm.state='pull';}
  else if(gm.state==='pull'){gm.len-=gm.hook?(gm.hook.ok?6:2.6):10;
    if(gm.len<=34){gm.len=34;goldLanded();}}
  tip=goldTip();
  var ln=document.getElementById('claw-line'),cl=document.getElementById('claw');
  if(ln){ln.style.height=gm.len+'px';ln.style.transform='rotate('+(-gm.ang)+'deg)';cl.style.left=tip.x+'px';cl.style.top=tip.y+'px';cl.style.transform='translate(-50%,-30%) rotate('+(-gm.ang)+'deg)';}
  if(gm.hook&&gm.hook.el){var n2=gm.hook;n2.el.style.left=(tip.x-n2.r)+'px';n2.el.style.top=(tip.y+4)+'px';}
  gm.raf=requestAnimationFrame(goldLoop);}
function goldDrop(){if(gm&&gm.kind==='gold'&&gm.state==='swing')gm.state='drop';}
function goldLanded(){var n=gm.hook;gm.hook=null;gm.state='swing';if(!n)return;if(n.el)n.el.remove();
  if(n.ok){gm.ok++;gm.score+=10+Math.max(0,4-n.w.zh.length)*5;playJudge(true);speak(n.w.zh);gmFlash('💰 '+esc(n.w.zh)+' <i>'+esc(n.w.py)+'</i> = '+esc(gmShort(n.w.en)),true);goldHud();gmLater(goldNext,300);}
  else{gmSeen(n.w);gm.time=Math.max(0,gm.time-3);playJudge(false);gmFlash('🪨 「'+esc(n.w.zh)+'」= '+esc(gmShort(n.w.en))+' · −3s',false);goldHud();}}
function goldDone(){if(!gm||gm.ended)return;gm.ended=true;gmEnd({emo:gm.ok>=6?'💰💰💰':gm.ok>=3?'💰💰':'💰',t:'时间到！',ten:"Time's up!",val:gm.score,xp:gm.ok*3,
  stats:[[gm.ok,'🪙 金块<i>Nuggets</i>'],[gm.score,'💰 分数<i>Points</i>']]});}



// ══ 练习 tab ══
function goPrac(){renderPrac();show('s-prac');}
function renderPrac(){
  document.getElementById('rw-lab').innerHTML=rwLink('bubbles','找表达','Phrase bank','PhraseLab.bank()');
  document.getElementById('prac-wb').innerHTML=wbHtml(true);
  var nm=prMistakes().length,mw=vocabSaved().length;
  document.getElementById('prac-tools').innerHTML=
     '<button type="button" class="mk-tool" onclick="goGames()"><span class="ic" style="background:#F6EFEA;color:#8C5A66">'+ico('tiles',20)+'</span><b>词汇游戏</b><small>Games</small></button>'
    +'<button type="button" class="mk-tool" onclick="goPaste()"><span class="ic" style="background:#E8F0F1;color:#3F666C">'+ico('search',20)+'</span><b>查词</b><small>Look up</small></button>'
    +'<button type="button" class="mk-tool'+(nm?'':' off')+'" onclick="'+(nm?'prDeck=\'m\';S.book=\'m\';save();wbStart()':'olEmpty(\'没有错题！奥莉都无聊得睡着了 Zzz\',\'No mistakes yet — Ollie got so bored she fell asleep.\')')+'"><span class="ic" style="background:#F6EFEA;color:#CA5C31">'+ico('cards',20)+'</span><b>错题本'+(nm?' · '+nm:'')+'</b><small>Mistakes</small></button>';
  document.getElementById('prac-list').innerHTML=
     '<button type="button" onclick="browseCards()">'+ico('book',20)+'<span>单词列表 <i>Word list</i></span><em>›</em></button>'
    +'<button type="button" onclick="setVocabHome()">'+ico('pen',20)+'<span>我的生词 <i>My words</i></span><em>'+mw+' ›</em></button>'
    +'<button type="button" onclick="wbStats()">'+ico('steps',20)+'<span>进度统计 <i>Progress</i></span><em>›</em></button>'
    +'<button type="button" onclick="wbSettings()">'+ico('tiles',20)+'<span>学习设置 <i>Settings</i></span><em>'+(prStyle()==='card'?'卡片 Cards':'测验 Quiz')+' ›</em></button>';
  scheduleWrap();}

// ══ RETENTION: weekly post, real challenges, class wall, words I saw, badges, progress, reminders ══
// Teacher-editable content lives in content.json (same folder). These are the defaults if it can't be loaded.
var WEEKLY=[
 {id:'w1',start:'2026-11-02',kind:'热评',kind_en:'Hot comment',src:'铁蛋「我的新形象有没有很惊艳」评论区',src_en:'From the comments on Tyler\'s video',link:'',
  who:'网友',text:'为啥染了黑头发显得更年轻了呢[表情]',en:'Why does dyeing his hair black make him look younger? [emoji]',likes:1491,
  words:[['为啥','wèishá','why (informal)'],['染','rǎn','to dye'],['黑头发','hēi tóufa','black hair'],['显得','xiǎnde','to look; to seem'],['年轻','niánqīng','young']],
  q:{zh:'这位网友觉得铁蛋染了黑头发以后怎么样？',en:'What does this user think of Tyler after he dyed his hair black?',opts:[['看起来更年轻了','He looks younger'],['看起来更老了','He looks older'],['看起来像中国人了','He looks Chinese now']],ans:0},
  task:{zh:'学这位网友，用「为啥……呢」给铁蛋写一条评论，问一个你好奇的问题。',en:'Like this user, write a comment to Tyler with 「为啥……呢」, asking something you are curious about.',hint:'为啥你的孩子一眼就认出你了呢？'}},
 {id:'w2',start:'2026-11-09',kind:'热评',kind_en:'Hot comment',src:'铁蛋「我的新形象有没有很惊艳」评论区',src_en:'From the comments on Tyler\'s video',link:'',
  who:'网友',text:'铁蛋还是黑头发显得你高级，有点像费翔[表情]',en:'Tiedan, black hair still makes you look classy; you look a bit like Fei Xiang [emoji]',likes:834,
  words:[['还是','háishi','… is better after all'],['高级','gāojí','classy; high-end'],['有点像','yǒudiǎn xiàng','looks a bit like'],['显得','xiǎnde','to look; to seem'],['费翔','Fèi Xiáng','Fei Xiang (a singer)']],
  q:{zh:'这位网友觉得铁蛋像谁？',en:'Who does this user think Tyler looks like?',opts:[['费翔','Fei Xiang'],['马斯克','Musk'],['巴斯光年','Buzz Lightyear']],ans:0},
  task:{zh:'用「有点像……」写一条评论：你觉得染发以后的铁蛋像谁？',en:'Write a comment with 「有点像……」: who do you think Tyler looks like with dyed hair?',hint:'铁蛋染了头发以后有点像……'}}
];
var CHALLENGES=[
 {id:'c1',start:'2026-11-02',e:'👀',zh:'在小红书上关注一位中国博主，看完他最新的一条笔记。',en:'Follow a Chinese creator on Xiaohongshu and read their latest note.'},
 {id:'c2',start:'2026-11-09',e:'❤️',zh:'给一条你喜欢的笔记点赞、收藏，再留一条中文评论。',en:'Like and save a note you enjoy, then leave a comment in Chinese.'},
 {id:'c3',start:'2026-11-16',e:'🔍',zh:'在小红书搜「挑战」，找一条挑战类视频，说说它有哪几个阶段。',en:'Search 「挑战」 on Xiaohongshu, find a challenge video and name its stages.'},
 {id:'c4',start:'2026-11-23',e:'💬',zh:'在一条真实的笔记下面，用「挺……的」或「更……了」写一条评论。',en:'Under a real note, write a comment using 「挺……的」 or 「更……了」.'}
];
var CONFIG={submitUrl:'',classBest:null},EXTRA_AUD={},EXTRA_PACK=null;
function loadContent(){if(location.protocol==='file:')return;
  fetch('content.json',{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){
    if(j.weekly&&j.weekly.length)WEEKLY=j.weekly;if(j.videos)VIDEOS=j.videos;syncVideos();if(j.challenges&&j.challenges.length)CHALLENGES=j.challenges;
    if(j.padlet)PADLET_URL=j.padlet;if(j.audio)EXTRA_AUD=j.audio;if(j.audioPack&&j.audioPack.file)EXTRA_PACK=j.audioPack;if(j.submitUrl!=null)CONFIG.submitUrl=j.submitUrl;if(j.classBest!==undefined)CONFIG.classBest=j.classBest;
    var cur=(document.querySelector('.screen.on')||{}).id;if(cur==='s-hub')renderHub();if(cur==='s-video-hub')renderChallengeVideoHub();if(cur==='s-prac')renderPrac();if(cur==='s-discover')renderDiscover();if(cur==='s-home')renderLanding();if(cur==='s-cards'&&!prRound&&!document.getElementById('pr-home').hidden)prHome();appBadge();
  }).catch(function(){});}
function ymd(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function started(x){return x.start&&x.start<=ymd(new Date());}
function weeklyNow(){return WEEKLY.filter(started).sort(function(a,b){return a.start<b.start?1:-1;});}
function challNow(){return CHALLENGES.filter(started).sort(function(a,b){return a.start<b.start?1:-1;});}
function wkState(id){S.wk=S.wk||{};return S.wk[id]||(S.wk[id]={});}
function wkDoneCount(){var n=0;for(var k in (S.wk||{}))if(S.wk[k].done)n++;return n;}
function chDoneCount(){var n=0;for(var k in (S.ch||{}))if(S.ch[k].done)n++;return n;}
function logEv(ev,d){S.log=S.log||[];S.log.push([Math.round(Date.now()/1000),ev,d==null?'':String(d)]);if(S.log.length>600)S.log.splice(0,S.log.length-600);}
function appBadge(){try{var w=weeklyNow()[0];var n=(w&&!wkState(w.id).done?1:0);if(navigator.setAppBadge){if(n)navigator.setAppBadge(n);else navigator.clearAppBadge();}}catch(e){}}

// hub: this week
function daysAgo(ts){return ts?Math.floor((Date.now()-ts)/864e5):null;}
function twHtml(){var w=weeklyNow()[0];if(!w||wkState(w.id).done)return '';
  return '<div class="hb-wk-wrap"><button type="button" class="hb-wk" onclick="goWeekly(\''+w.id+'\')"><span class="hb-wki">'+ico('mail',20)+'</span><span class="hb-wkt"><b>每周一帖 <i>Weekly post</i></b><small>'+esc(w.text.replace(/\[[^\]]*\]/g,''))+'</small></span><span class="tw-new">NEW</span></button>'+olPeekButtonHtml()+'</div>';}
function openWall(){S.wallSeen=Date.now();logEv('wall');save();try{window.open(PADLET_URL,'_blank','noopener');}catch(e){}renderHub();}

// weekly post
var wkCur=null;
function goWeekly(id){var L=weeklyNow();if(!L.length){toast('这周的帖子还没上线。','This week\u0027s post isn\u0027t online yet.');return;}
  wkCur=L.filter(function(x){return x.id===id;})[0]||L[0];logEv('weekly',wkCur.id);renderWeekly();show('s-weekly');}
function wkWordOn(zh){return vocabSaved().indexOf(zh)>=0;}
function renderWeekly(){var w=wkCur,st=wkState(w.id),L=weeklyNow(),idx=L.indexOf(w);
  var h='<div class="chip">每周一帖 Weekly post · '+esc(w.start.slice(5).replace('-','/'))+'</div>';
  if(L.length>1)h+='<div class="wk-weeks">'+L.map(function(x,i){return '<button type="button" class="'+(x===w?'on':'')+'" onclick="wkCur=WEEKLY.filter(function(y){return y.id===\''+x.id+'\';})[0];renderWeekly();window.scrollTo(0,0)">'+(i===0?'本周 This week':x.start.slice(5).replace('-','/'))+(wkState(x.id).done?' ✓':'')+'</button>';}).join('')+'</div>';
  h+='<div class="wk-post"><div class="wk-src">'+esc(w.kind)+' <span>'+esc(w.kind_en||'')+'</span> · '+esc(w.src)+'</div>'
    +'<div class="wk-who"><span class="wk-av">'+esc((w.who||'网').charAt(0))+'</span>'+esc(w.who||'网友')+'</div>'
    +'<div class="wk-text" data-en="'+escAttr(w.en)+'">'+esc(w.text)+'</div>'
    +'<div class="wk-meta"><button type="button" class="sc-btn" onclick="speak(wkCur.text.replace(/\\[[^\\]]*\\]/g,\'\'))">🔊</button>'+(w.likes?'<span>♥ '+fmtN(w.likes)+'</span>':'')+'</div></div>';
  // 1 words
  h+='<div class="wk-step"><div class="wk-sh"><span>1</span>五个词 <i>5 words</i></div><div class="wk-words">'
    +w.words.map(function(x,i){var on=wkWordOn(x[0]);return '<div class="wk-w"><button type="button" class="wk-say" onclick="speak(\''+x[0]+'\')">🔊</button><div class="wk-wt"><b>'+esc(x[0])+'</b><i>'+esc(x[1])+'</i><small>'+esc(x[2])+'</small></div><button type="button" class="wk-add'+(on?' on':'')+'" onclick="wkAdd('+i+')">'+(on?'★ 已加入':'☆ 加入')+'</button></div>';}).join('')
    +'</div><button type="button" class="sbtn" onclick="wkAdd(-1)">'+(wkAllOn()?'全部移出生词本 <span style="font-weight:500;color:var(--ink3)">Remove all</span>':'全部加入生词本 <span style="font-weight:500;color:var(--ink3)">Add all to my words</span>')+'</button></div>';
  // 2 question
  var q=w.q,pk=st.q;h+='<div class="wk-step"><div class="wk-sh"><span>2</span>读懂了吗？ <i>Did you get it?</i></div><div class="rd-q" data-en="'+escAttr(q.en)+'">'+esc(q.zh)+'</div><div class="rd-opts">'
    +q.opts.map(function(o,i){return '<button type="button" class="rd-opt'+(pk!=null?(i===q.ans?' ok':(i===pk?' no':' dim')):'')+'"'+(pk!=null?' disabled':'')+' onclick="wkPick('+i+')">'+esc(o[0])+(pk!=null?'<small class="wk-oe">'+esc(o[1])+'</small>':'')+'</button>';}).join('')+'</div>'
    +(pk!=null?'<div class="rd-fb '+(pk===q.ans?'ok':'no')+'">'+(pk===q.ans?'🎉 答对了！ <span>Correct!</span>':'💡 答案 <span>Answer</span>：'+esc(q.opts[q.ans][0]))+'</div>':'')+'</div>';
  // 3 comment
  h+='<div class="wk-step"><div class="wk-sh"><span>3</span>轮到你评论 <i>Your turn to comment</i></div><div class="wk-task" data-en="'+escAttr(w.task.en)+'">'+esc(w.task.zh)+'</div>'
    +(w.task.hint?'<details class="wk-hint"><summary>看示例 · See an example</summary>'+esc(w.task.hint)+'</details>':'')
    +'<button type="button" class="rw rw-entry" onclick="PhraseLab.bank(\'wk-c\')">找表达 · Phrase bank ↗</button><textarea class="ps-in" id="wk-c" rows="3" placeholder="写你的评论 Write your comment" oninput="wkState(wkCur.id).c=this.value;save()">'+esc(st.c||'')+'</textarea>';
  if(st.done)h+='<div class="wk-done">🎉 这周的帖子完成了！ <span>Done for this week!</span></div><div class="wk-links"><button type="button" class="sbtn" onclick="wkCopy(this)">📋 复制我的评论 Copy</button>'
    +'<a class="sbtn" href="'+escAttr(w.link||VIDEO_URL)+'" target="_blank" rel="noopener">去原帖评论 Comment on the post ↗</a>'+(PADLET_URL?'<a class="sbtn" href="'+escAttr(PADLET_URL)+'" target="_blank" rel="noopener">或发到班级墙 Or post on the class wall ↗</a>':'')+'</div>';
  else h+='<button type="button" class="pbtn" onclick="wkFinish()">完成 <span>Done</span> ✓</button>';
  h+='</div>';
  var b=document.getElementById('wk-body');b.innerHTML=h;addEnToggles(b);scheduleWrap();}
function wkAllOn(){return wkCur.words.every(function(x){return wkWordOn(x[0]);});}
function wkAdd(i){var w=wkCur,V=vocabSaved();
  if(i>=0){var x=w.words[i],k=V.indexOf(x[0]);if(k>=0)V.splice(k,1);else addMyWord(x[0],x[1],x[2],w.text);}
  else if(wkAllOn())w.words.forEach(function(x){var k=V.indexOf(x[0]);if(k>=0)V.splice(k,1);});
  else w.words.forEach(function(x){if(!wkWordOn(x[0]))addMyWord(x[0],x[1],x[2],w.text);});
  save();renderWeekly();}
function wkPick(i){var st=wkState(wkCur.id);if(st.q!=null)return;st.q=i;if(i===wkCur.q.ans){fxJudge(true);var d=prToday();d.xp+=5;S.xp=(S.xp||0)+5;}else fxJudge(false);prBumpStreak();save();renderWeekly();}
function wkFinish(){var st=wkState(wkCur.id),c=(document.getElementById('wk-c').value||'').trim();
  if(c.replace(/\s/g,'').length<4){toast('先写一条评论吧（至少 4 个字）','Write a comment first (at least 4 characters)');return;}
  st.c=c;st.done=true;var d=prToday();d.xp+=15;S.xp=(S.xp||0)+15;prBumpStreak();logEv('weekly-done',wkCur.id);save();fxJudge(true);renderWeekly();appBadge();renderHub();}
function wkCopy(b){var t=wkState(wkCur.id).c||'';try{navigator.clipboard.writeText(t).then(function(){b.textContent='已复制 Copied ✓';});}catch(e){}}

// real challenges
function goChall(){logEv('challenges');renderChall();show('s-chall');}
function renderChall(){S.ch=S.ch||{};var L=challNow();
  var h=L.length?L.map(function(c,i){var st=S.ch[c.id]||{};return '<div class="ch-card'+(st.done?' done':'')+'"><div class="ch-top"><span class="ch-e">'+c.e+'</span><span class="ch-w">'+(i===0?'本周 This week':esc(c.start.slice(5).replace('-','/')))+'</span>'+(st.done?'<span class="ch-ok">✓ 做到了 Done</span>':'')+'</div>'
    +'<div class="ch-zh" data-en="'+escAttr(c.en)+'">'+esc(c.zh)+'</div>'
    +'<textarea class="ps-in" rows="2" placeholder="简单写写你做了什么（可以不写） What did you do? (optional)" oninput="S.ch[\''+c.id+'\']=S.ch[\''+c.id+'\']||{};S.ch[\''+c.id+'\'].note=this.value;save()">'+esc(st.note||'')+'</textarea>'
    +'<div class="ch-acts"><button type="button" class="'+(st.done?'sbtn':'pbtn')+'" onclick="chDone(\''+c.id+'\')">'+(st.done?'撤销 Undo':'我做到了 I did it ✓')+'</button>'
    +(CONFIG.submitUrl?'<a class="sbtn" href="'+escAttr(CONFIG.submitUrl)+'" target="_blank" rel="noopener">交截图 Submit a screenshot ↗</a>':'')+'</div></div>';}).join('')
    :'<div class="f-empty">挑战还没开始，下周见！ No challenge yet — see you next week!</div>';
  if(!CONFIG.submitUrl&&L.length)h+='<div class="ch-note" data-en="When you finish, remember to take a screenshot and show the teacher in class.">做完记得截图，上课的时候给老师看。</div>';
  var el=document.getElementById('ch-list');el.innerHTML=h;addEnToggles(el);scheduleWrap();}
function chDone(id){S.ch=S.ch||{};var st=S.ch[id]=S.ch[id]||{};st.done=!st.done;if(st.done){st.t=Date.now();var d=prToday();d.xp+=20;S.xp=(S.xp||0)+20;prBumpStreak();fxJudge(true);logEv('challenge-done',id);}save();renderChall();}

// words I saw: paste → split into words → add to my practice
var BIGDICT=null,bigLoading=null;
function loadBigDict(){if(BIGDICT)return Promise.resolve(BIGDICT);if(bigLoading)return bigLoading;
  bigLoading=fetch('dict-v1.txt').then(function(r){if(!r.ok)throw 0;return r.text();}).then(function(t){var m=new Map();t.split('\n').forEach(function(l){var a=l.split('\t');if(a.length>=4)m.set(a[0],[a[1],a[2],+a[3]]);});BIGDICT=m;return m;}).catch(function(){bigLoading=null;return null;});
  return bigLoading;}
function psLook(w){var e=getEntry(w);if(e&&e.en)return {py:e.py,en:e.en,f:BIGDICT&&BIGDICT.get(w)?BIGDICT.get(w)[2]:800};var b=BIGDICT&&BIGDICT.get(w);return b?{py:b[0],en:b[1],f:b[2]}:null;}
function isHan(c){return /[㐀-鿿]/.test(c);}
function psSeg(t){var out=[],i=0;
  while(i<t.length){if(!isHan(t[i])){var j=i;while(j<t.length&&!isHan(t[j]))j++;out.push({t:t.slice(i,j),han:false});i=j;continue;}
    var j2=i;while(j2<t.length&&isHan(t[j2]))j2++;var run=t.slice(i,j2),n=run.length,best=[0],prev=[0];
    for(var k=1;k<=n;k++){best[k]=-1e9;for(var L=1;L<=Math.min(6,k);L++){var w=run.slice(k-L,k),e=psLook(w),sc=e?Math.log(Math.max(e.f,1))-18:(L===1?-30:null);if(sc==null)continue;if(best[k-L]+sc>best[k]){best[k]=best[k-L]+sc;prev[k]=k-L;}}}
    var seg=[],k2=n;while(k2>0){seg.unshift(run.slice(prev[k2],k2));k2=prev[k2];}
    seg.forEach(function(w){out.push({t:w,han:true,e:psLook(w)});});i=j2;}
  return out;}
var LK_LIST=null,lkT=null;
function goPaste(){logEv('lookup-open');show('s-paste');renderPsMine();loadBigDict().then(lkBuild);setTimeout(function(){var i=document.getElementById('ps-in');if(i&&!i.value)try{i.focus();}catch(e){}},300);}
function lkTone(p){return String(p||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z]/g,'');}
function lkBuild(){if(LK_LIST||!BIGDICT)return;var a=[];BIGDICT.forEach(function(v,k){a.push([k,v[0],v[1],v[2],lkTone(v[0])]);});
  Object.keys(DICT).forEach(function(k){if(!BIGDICT.has(k)){var e=getEntry(k);if(e)a.push([k,e.py,e.en,500,lkTone(e.py)]);}});
  a.sort(function(x,y){return y[3]-x[3];});LK_LIST=a;}
function lkInput(){clearTimeout(lkT);lkT=setTimeout(lkRun,200);}
function lkClear(){var i=document.getElementById('ps-in');i.value='';lkRun();try{i.focus();}catch(e){}}
function lkRow(w,py,en,big){var on=vocabSaved().indexOf(w)>=0;
  return '<div class="lk-row'+(big?' big':'')+'"><button type="button" class="lk-say" onclick="speak(\''+w+'\')">'+esc(w)+'</button><div class="lk-b"><i>'+esc(py)+'</i><small>'+esc(en)+'</small></div>'
    +'<button type="button" class="v-star'+(on?' on':'')+'" data-w="'+escAttr(w)+'" data-py="'+escAttr(py)+'" data-m="'+escAttr(en)+'" aria-label="生词本 My words" onclick="lkStar(this)">'+(on?'★':'☆')+'</button></div>';}
function lkStar(b){var w=b.getAttribute('data-w'),L=vocabSaved(),i=L.indexOf(w);
  if(i>=0){L.splice(i,1);b.classList.remove('on');b.textContent='☆';}
  else{addMyWord(w,b.getAttribute('data-py'),b.getAttribute('data-m'),(document.getElementById('ps-in').value||'').slice(0,40));b.classList.add('on');b.textContent='★';}
  save();renderPsMine();}
function lkRun(){var q=(document.getElementById('ps-in').value||'').trim(),o=document.getElementById('ps-out');
  if(!q){o.innerHTML='';return;}
  loadBigDict().then(function(){lkBuild();if(q!==(document.getElementById('ps-in').value||'').trim())return;var h='';
    if(/[\u3400-\u9fff]/.test(q)){
      var e=psLook(q),rel=[];if(e)h+=lkRow(q,e.py,e.en,true);
      if(!e&&q.length>1){var toks=psSeg(q).filter(function(t){return t.han&&t.e;});if(toks.length>1||(toks.length&&toks[0].t!==q))h+=toks.map(function(t){return lkRow(t.t,t.e.py,t.e.en);}).join('');}
      if(LK_LIST&&q.length<=4)for(var i=0;i<LK_LIST.length&&rel.length<12;i++){var x=LK_LIST[i];if(x[0]!==q&&x[0].indexOf(q)>=0)rel.push(x);}
      if(rel.length)h+='<div class="lk-h">含「'+esc(q)+'」的词 <span>Words with it</span></div>'+rel.map(function(x){return lkRow(x[0],x[1],x[2]);}).join('');
    } else {
      var t=lkTone(q),ql=q.toLowerCase().replace(/[^a-z ]/g,'').trim(),res=[],re=ql.length>=3?new RegExp('(^|[^a-z])'+ql,'i'):null;
      var ex=ql.length>=2?new RegExp('(^|[^a-z])'+ql+'($|[^a-z])','i'):null;
      if(LK_LIST&&t){for(var j=0;j<LK_LIST.length&&res.length<8;j++){var y=LK_LIST[j];if(y[4]===t||(ex&&ex.test(y[2].split(';')[0])))res.push(y);}
        for(var j2=0;j2<LK_LIST.length&&res.length<20;j2++){var y2=LK_LIST[j2];if(res.indexOf(y2)<0&&(y2[4].indexOf(t)===0||(re&&re.test(y2[2]))))res.push(y2);}}
      h+=res.map(function(x){return lkRow(x[0],x[1],x[2]);}).join('');
    }
    if(!h)h='<div class="f-empty">没找到 Nothing found</div>';
    h+='<details class="ps-man"><summary>找不到？自己加一个词 Add a word yourself</summary><input id="ps-mz" placeholder="词 Word"><input id="ps-mp" placeholder="拼音 Pinyin (可以不写 optional)"><input id="ps-me" placeholder="意思 Meaning"><button type="button" class="sbtn" onclick="psManual()">加入 Add</button></details>';
    o.innerHTML=h;});}
function addMyWord(zh,py,en,src,quiet){S.myWords=S.myWords||{};if(!getEntry(zh)||!DICT[zh])S.myWords[zh]={py:py||'',en:en||'',src:src||'',t:Date.now()};var L=vocabSaved();if(L.indexOf(zh)<0)L.unshift(zh);logEv('add-word',zh);}
function psManual(){var z=document.getElementById('ps-mz').value.trim(),p=document.getElementById('ps-mp').value.trim(),e=document.getElementById('ps-me').value.trim();
  if(!z||!e){toast('写上词和意思','Write the word and its meaning');return;}addMyWord(z,p,e,'');save();renderPsMine();toast('已加入：'+z,'Added: '+z);
  document.getElementById('ps-mz').value='';document.getElementById('ps-mp').value='';document.getElementById('ps-me').value='';}
function renderPsMine(){var L=vocabSaved().filter(function(w){return getEntry(w);}).slice(0,12);
  document.getElementById('ps-mine').innerHTML=L.length?'<div class="ps-mh">我的生词 <span>My words</span></div><div class="ps-chips">'+L.map(function(w){return '<button type="button" class="ps-c" onclick="speak(\''+w+'\')">'+esc(w)+'</button>';}).join('')+'</div>'
    +'<div class="ps-go"><button type="button" class="pbtn pbtn-dark" onclick="prDeck=\'v\';S.book=\'v\';save();goCards()">🔥 练这些词 Practise them</button><button type="button" class="sbtn" onclick="gmSrc=\'mine\';goGames()">🎮 用它们玩游戏 Play games</button></div>':'';}

// badges
var BADGES=[
 ['watch','🎬','看完视频','Watched the video',function(){return !!S.videoSeen;}],
 ['read','📖','完成听读','Listen and read',function(){return !!S.scriptSeen;}],
 ['s3','🔥','连续 3 天','3-day streak',function(){return (S.prBest||0)>=3;}],
 ['s7','🔥','连续 7 天','7-day streak',function(){return (S.prBest||0)>=7;}],
 ['game','🎮','玩过游戏','Played a game',function(){return !!S.gamesDone;}],
 ['game3','🏆','三个游戏都玩过','Played all 3 games',function(){var g=S.games||{};return g.match!=null&&g.fish!=null&&g.gold!=null;}],
 ['post','✏️','发了第一条笔记','First post',function(){return !!S.postDone;}],
 ['cmt','💬','写了评论','Wrote a comment',function(){return !!(S.formDone||S.commentChecked);}],
 ['wk1','📮','完成每周一帖','A weekly post',function(){return wkDoneCount()>=1;}],
 ['wk4','📬','完成 4 次每周一帖','4 weekly posts',function(){return wkDoneCount()>=4;}],
 ['real','🌏','完成真实挑战','Real-world challenge',function(){return chDoneCount()>=1;}],
 ['w10','📌','收藏 10 个生词','Saved 10 words',function(){return vocabSaved().length>=10;}]];
// Simplified rewards: only stars (daily goal) and the day streak are shown. Set BADGES_ON=true to bring badges back.
var BADGES_ON=false;
var badgeBusy=false;
function checkBadges(){if(!BADGES_ON||badgeBusy)return;badgeBusy=true;try{S.badges=S.badges||[];var nw=[];
  BADGES.forEach(function(b){if(S.badges.indexOf(b[0])<0&&b[4]()){S.badges.push(b[0]);nw.push(b);}});
  if(nw.length){S.newBadge=true;save();var b=nw[nw.length-1];toast('🏅 新徽章：'+b[1]+' '+b[2],'New badge: '+b[3]);tabDot();}}finally{badgeBusy=false;}}
function tabDot(){var t=document.querySelector('#tabbar .tab[data-scr="s-report"]');if(t)t.classList.toggle('dot',BADGES_ON&&!!S.newBadge);}

// my progress (on 我的)
function progHtml(){var r=srs(),kw=0,kp=0;L1_WORDS.forEach(function(w,i){if(r[KP+'w'+i]&&r[KP+'w'+i].b>=1)kw++;});L1_PATS.forEach(function(p,i){if(r[KP+'p'+i]&&r[KP+'p'+i].b>=1)kp++;});
  var tot=L1_WORDS.length+L1_PATS.length,pct=Math.round((kw+kp)/tot*100),deg=pct*3.6;

  var h='<div class="me-card"><div class="rw-overview-title">视频 '+COURSE+' · '+esc(rwTitles[COURSE])+'</div><div class="me-top"><div class="me-ring" style="background:conic-gradient(#D28440 '+deg+'deg,#F8EBDF 0)"><div><b>'+pct+'%</b><small>重点表达<br><span class="en-x">Key expressions</span></small></div></div>'
    +'<div class="me-nums"><div><b>'+kw+'<i>/'+L1_WORDS.length+'</i></b><span>重点词 Key words</span></div><div><b>'+kp+'<i>/'+L1_PATS.length+'</i></b><span>句式 Patterns</span></div><div><b>'+vocabSaved().length+'</b><span>我的生词 My words</span></div>'
    +'<div><b>🔥 '+prStreak()+'</b><span>连续天数 Day streak</span></div></div></div>'
+'</div>';
  h+=rwEvidence();
  if(BADGES_ON)h+='<div class="me-card"><div class="me-k">徽章 <span>Badges · '+(S.badges||[]).length+'/'+BADGES.length+'</span></div><div class="bd-grid">'
    +BADGES.map(function(b){var got=(S.badges||[]).indexOf(b[0])>=0;return '<div class="bd'+(got?' got':'')+'"><span>'+b[1]+'</span><b>'+b[2]+'</b><small>'+b[3]+'</small></div>';}).join('')+'</div></div>';
  return h;}
function toolsHtml(){var row=function(i,cn,en,val,act){return '<button type="button" onclick="'+act+'">'+ico(i,20)+'<span>'+cn+' <i>'+en+'</i></span><em>'+(val||'')+' ›</em></button>';};
  var c=challNow()[0],cd=c&&S.ch&&S.ch[c.id]&&S.ch[c.id].done;
  return '<div class="pg-h">真实世界 <span>Out there</span></div><div class="mk-list">'
    +row('flag','真实挑战','Real challenge',c?(cd?'✓ 本周 This week':'本周 This week'):'','goChall()')
    +(PADLET_URL?row('people','班级墙','Class wall','↗','openWall()'):'')+'</div>'
    +'<div class="pg-h">设置 <span>Settings</span></div><div class="mk-list">'
    +row('question','使用说明','How it works','','backToHub();setTimeout(helpTour,350)')
    +row('play','发音','Voice',VOICE==='m'?'男声 Male':'女声 Female',"setVoice(VOICE==='m'?'f':'m');showReport()")
    +row('search','点词看意思','Tap a word for its meaning',lookupOn?'开 On':'关 Off','setLookup(!lookupOn);showReport()')
    +row('mail','每日提醒','Daily reminder',S.remT||'20:00','meReminder()')
    +row('book','导出学习记录','Export my record (CSV)','','exportLog()')
    +row('cards','备份和恢复进度','Back up & restore','','backupOpen()')
    +row('steps','重新开始','Start over','','resetProgress()')+'</div>';}
function meReminder(){wbOpen('<div class="wb-ph">每日提醒 <span>Daily reminder</span></div><div class="me-sub" style="margin:0 0 10px">选一个时间，加到手机日历里。<span class="en-auto"> Pick a time and add it to your calendar.</span></div><div class="me-rem"><input type="time" id="rem-t" value="'+(S.remT||'20:00')+'" onchange="S.remT=this.value;save()"><button type="button" class="pbtn" onclick="addReminder()">加到日历 <span>Add to calendar</span></button></div>');}
function siteUrl(){return /^https?:/.test(location.protocol)?location.origin+location.pathname:'https://jiahangwu2024.github.io/chinese-social-media-game/';}
function dl(name,text,type){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},1000);}
function addReminder(){var t=(document.getElementById('rem-t').value||'20:00').split(':'),d=new Date();d.setDate(d.getDate()+1);
  var p=function(n){return String(n).padStart(2,'0');},day=d.getFullYear()+p(d.getMonth()+1)+p(d.getDate()),now=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z',u=siteUrl();
  var ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//NavCSM//Reminder//CN','BEGIN:VEVENT','UID:navcsm-daily-'+Date.now()+'@navcsm','DTSTAMP:'+now,'DTSTART:'+day+'T'+p(+t[0])+p(+t[1])+'00','DURATION:PT5M','RRULE:FREQ=DAILY',
    'SUMMARY:玩转中国社媒 · 练 3 分钟中文 🔥','DESCRIPTION:打开 app 练一组单词 Practise for 3 minutes: '+u,'URL:'+u,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:练 3 分钟中文','TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  S.remT=t.join(':');logEv('reminder',S.remT);save();dl('navcsm-reminder.ics',ics,'text/calendar');toast('打开下载的文件，加到日历','Open the downloaded file to add it to the calendar');}
function exportLog(){var q=function(v){v=String(v==null?'':v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;};
  var rows=[['name',S.name||''],['exported',new Date().toISOString()],['streak',prStreak()],['best_streak',S.prBest||0],['xp_total',S.xp||0],['words_saved',vocabSaved().length],['weekly_done',wkDoneCount()],['challenges_done',chDoneCount()],['badges',(S.badges||[]).join(' ')],[],['time','event','detail']];
  (S.log||[]).forEach(function(e){rows.push([new Date(e[0]*1000).toISOString(),e[1],e[2]]);});
  dl('navcsm-record-'+ymd(new Date())+'.csv','﻿'+rows.map(function(r){return r.map(q).join(',');}).join('\n'),'text/csv');}


// ── SHADOWING: listen, record yourself, play both back; speech recognition gives a score when the phone supports it ──
var shCur=null,shUrls={};
function shOK(){return !!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder&&window.isSecureContext);}
function shStop(){if(shCur){try{if(shCur.rec.state!=='inactive')shCur.rec.stop();}catch(e){}}}
function shMime(){var c=['audio/mp4','audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus'];if(!window.MediaRecorder||!MediaRecorder.isTypeSupported)return '';for(var i=0;i<c.length;i++)if(MediaRecorder.isTypeSupported(c[i]))return c[i];return '';}
// Record only (no speech recognition at the same time: on phones it takes the microphone and the recording comes out silent).
function shRec(n){var L=scLine(n);if(!L)return;
  if(shCur){var same=shCur.n===n;shStop();if(same)return;}
  try{if(audCur)audCur.pause();if(window.speechSynthesis)speechSynthesis.cancel();}catch(e){}
  navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}}).then(function(st){
    var mt=shMime(),chunks=[],rec;try{rec=mt?new MediaRecorder(st,{mimeType:mt}):new MediaRecorder(st);}catch(e){rec=new MediaRecorder(st);}
    var b=document.getElementById('sh-'+n),cur={n:n,rec:rec};shCur=cur;
    rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data);};
    rec.onstop=function(){st.getTracks().forEach(function(t){t.stop();});clearTimeout(cur.to);if(b){b.classList.remove('rec');b.textContent='🎤';}shCur=null;
      var type=rec.mimeType||(chunks[0]&&chunks[0].type)||mt||'audio/mp4',blob=new Blob(chunks,{type:type});
      if(!blob.size){toast('没录到声音，再试一次','No sound was recorded. Try again.');return;}
      if(shUrls[n])URL.revokeObjectURL(shUrls[n]);shUrls[n]=URL.createObjectURL(blob);shShow(n);logEv('shadow',n);shAssess(n,blob);};
    rec.start(250);if(b){b.classList.add('rec');b.textContent='⏹';}
    cur.to=setTimeout(function(){if(rec.state!=='inactive')rec.stop();},3000+prStrip(L.zh).length*500);
    var box=document.getElementById('shb-'+n);if(box)box.innerHTML='<div class="sh-live">● 正在录音，说完点 ⏹ <span>Recording — tap ⏹ when done</span></div>';
  }).catch(function(){toast('需要允许使用麦克风才能跟读','You need to allow the microphone to read along');});}
function shShow(n){var box=document.getElementById('shb-'+n);if(!box)return;
  box.innerHTML='<div class="sh-row"><button type="button" class="sh-p" onclick="scSay('+n+')">🔊 示范 <span>Model</span></button>'
    +'<button type="button" class="sh-p me" onclick="shPlay('+n+')">▶ 我的 <span>Mine</span></button>'
    +'<button type="button" class="sh-p" onclick="shRec('+n+')">🎤 再录 <span>Again</span></button></div>';}
// ── PRONUNCIATION SCORE (Azure pronunciation assessment via the course server) ──
// The recording is turned into 16 kHz mono WAV in the browser, sent with the sentence, and scored per character.
// ★ Render server address: if the Render service is renamed (e.g. -11 → -12), change ONLY this line.
var RENDER_SERVER='https://participateinchinesesocialmedia-10.onrender.com';
// On GitHub Pages the API lives on Render; when the site is served by server.py itself, use the same site.
var API_BASE=location.origin==='https://jiahangwu2024.github.io'?RENDER_SERVER:'.';
var shAssessOff=false,shCtx=null;
function shToWav(blob){
  shCtx=shCtx||new (window.AudioContext||window.webkitAudioContext)();
  return blob.arrayBuffer().then(function(buf){return new Promise(function(ok,no){shCtx.decodeAudioData(buf,ok,no);});}).then(function(au){
    var rate=16000,len=Math.max(1,Math.ceil(au.duration*rate)),off=new OfflineAudioContext(1,len,rate),src=off.createBufferSource();
    src.buffer=au;src.connect(off.destination);src.start();return off.startRendering();
  }).then(function(r){var d=r.getChannelData(0),n=d.length,out=new DataView(new ArrayBuffer(44+n*2));
    function str(o,t){for(var i=0;i<t.length;i++)out.setUint8(o+i,t.charCodeAt(i));}
    str(0,'RIFF');out.setUint32(4,36+n*2,true);str(8,'WAVE');str(12,'fmt ');out.setUint32(16,16,true);out.setUint16(20,1,true);out.setUint16(22,1,true);
    out.setUint32(24,16000,true);out.setUint32(28,32000,true);out.setUint16(32,2,true);out.setUint16(34,16,true);str(36,'data');out.setUint32(40,n*2,true);
    for(var i=0;i<n;i++){var v=Math.max(-1,Math.min(1,d[i]));out.setInt16(44+i*2,v<0?v*0x8000:v*0x7FFF,true);}
    var wav=new Blob([out],{type:'audio/wav'});wav.pcm=d;return wav;});}   // pcm: 16 kHz samples, kept for the tone check
function shAssess(n,blob){var L=scLine(n),box=document.getElementById('shb-'+n);if(!L||!box||shAssessOff||!window.OfflineAudioContext)return;
  var wait=document.createElement('div');wait.className='sh-wait';wait.innerHTML='奥莉在听你的发音… <span>Scoring…</span>';box.appendChild(wait);
  var pcm=null;
  shToWav(blob).then(function(wav){
    if(wav.size>16000*2*30)throw new Error('long');
    pcm=wav.pcm;
    return fetch(API_BASE+'/api/assess',{method:'POST',headers:{'Content-Type':'audio/wav','X-Ref-Text':encodeURIComponent(L.zh)},body:wav});
  }).then(function(r){
    if(r.status===503||r.status===404||r.status===405){shAssessOff=true;wait.remove();return;}   // scoring not set up on this server: keep plain record/playback
    return r.json().catch(function(){return {};}).then(function(j){wait.remove();
      if(!r.ok){shScoreMsg(box,j.message||'打分失败，再试一次 · Scoring failed, try again');return;}
      if(!j.ok||j.pron==null){shScoreMsg(box,'没听清楚，靠近手机再读一遍 · Couldn\u0027t hear you clearly. Move closer and try again.');return;}
      shScore(n,box,j,pcm);});
  }).catch(function(e){wait.remove();shScoreMsg(box,e&&e.message==='long'?'录音太长了，读一句就好 · Too long: read just this line':'打分失败，再试一次 · Scoring failed, try again');});}
function shScoreMsg(box,t){var d=document.createElement('div');d.className='sh-sc-msg';d.textContent=t;box.appendChild(d);}
function shTier(s){return s==null?'':s>=85?'good':s>=65?'ok':'bad';}
// Tone hints from Azure's syllable timings + our own pitch check → [{wi, ch, want, got}] (clear mismatches only)
function shTones(j,pcm){if(!pcm||!j.words)return [];var syl=[],cjk=/[\u3400-\u9fff]/;
  j.words.forEach(function(w,wi){if(w.e==='Omission'||w.e==='Insertion')return;
    var ch=Array.from(w.w||'').filter(function(c){return cjk.test(c);}),ph=w.p||[];
    if(!ch.length||ch.length!==ph.length)return;   // one Azure phoneme = one syllable, e.g. "ma 3"
    var part=w.o!=null&&w.d!=null?w.d/ph.length:null;   // no syllable times → split the word evenly
    ph.forEach(function(p,k){var m=/(\d)\s*$/.exec(p.p||''),t0=p.o!=null?p.o:part!=null?w.o+k*part:null,dd=p.d!=null?p.d:part;
      syl.push({wi:wi,ch:ch[k],tone:m?+m[1]:5,t0:t0,t1:t0!=null&&dd!=null?t0+dd:null,ps:p.s});});});
  if(!syl.length||syl.some(function(y){return y.t0==null||y.t1==null;}))return [];   // server without timings
  var res;try{res=toneCheck(pcm,16000,syl);save();}catch(e){return [];}
  return res.map(function(r,k){return {wi:syl[k].wi,ch:r.ch,want:r.want,got:r.got,ok:r.ok};})
    .filter(function(r){return !r.ok;});}
function shScore(n,box,j,pcm){
  var best=(S.shBest=S.shBest||{}),prev=best[n];if(prev==null||j.pron>prev){best[n]=j.pron;save();}
  logEv('assess',n+':'+j.pron);
  var tones=shTones(j,pcm),toneW={};tones.forEach(function(t){toneW[t.wi]=1;});
  if(tones.length)logEv('tone',n+':'+tones.map(function(t){return t.ch+t.want+'>'+t.got;}).join(','));
  var chars=(j.words||[]).map(function(w,wi){var cls=(w.e==='Omission'?'miss':w.e==='Insertion'?'extra':shTier(w.s))+(toneW[wi]?' tone':'');
      return '<button type="button" class="sh-ch '+cls+'" onclick="speak('+JSON.stringify(w.w).replace(/"/g,'&quot;')+')" title="'+(w.s==null?'':w.s+' 分')+'">'+esc(w.w)+'</button>';}).join('');
  var weak=(j.words||[]).filter(function(w){return w.e!=='Insertion'&&(w.e==='Omission'||(w.s!=null&&w.s<65));}).slice(0,3);
  var tip=weak.length?'<div class="sh-tip">多练练：'+weak.map(function(w){return '「'+esc(w.w)+'」'+(w.e==='Omission'?'(漏读)':'');}).join('')+'<span>点字可以听标准发音 · Tap a word to hear it</span></div>'
    :tones.length?'<div class="sh-tip good">每个字的音都读得不错，再注意一下声调。<span>The sounds are good, now check the tones.</span></div>'
    :'<div class="sh-tip good">每个字都读得不错！<span>Every word sounds good!</span></div>';
  var bar=function(cn,en,v){return '<div class="sh-m"><span>'+cn+' <i>'+en+'</i></span><b>'+(v==null?'–':v)+'</b><em><i class="'+shTier(v)+'" style="width:'+(v||0)+'%"></i></em></div>';};
  var d=document.createElement('div');d.className='sh-score';
  d.innerHTML='<div class="sh-big '+shTier(j.pron)+'"><b>'+j.pron+'</b><span>发音分<br><i>Score</i></span>'+(prev!=null&&j.pron>prev?'<em>↑ 比上次高 Better!</em>':'')+'</div>'
    +'<div class="sh-ms">'+bar('准确','Accuracy',j.accuracy)+bar('流利','Fluency',j.fluency)+bar('完整','Completeness',j.completeness)+'</div>'
    +'<div class="sh-chars">'+chars+'</div>'+tip
    +(tones.length?'<div class="sh-tone"><b>声调提示（参考）<i>Tone hint (estimate)</i></b>'+tones.slice(0,3).map(function(t){var a=TONE_NAMES[t.want],g=TONE_NAMES[t.got];
        return '<p>「'+esc(t.ch)+'」应该是'+a[0]+'（'+a[2]+'），听起来像'+g[0]+'（'+g[2]+'）<span>should be '+a[1]+', sounded '+g[1]+'</span></p>';}).join('')+'</div>':'');
  box.appendChild(d);
  if(typeof fxJudge==='function'&&j.pron>=85)fxJudge(true);}
// ── TONE CHECK ──────────────────────────────────────────────────────────────
// Azure scores sounds but barely notices tones, so tones are checked here from the pitch curve.
// 1) YIN pitch tracking on the 16 kHz recording; 2) each syllable's time span comes from Azure;
// 3) the curve (in semitones vs the speaker's middle pitch) is checked against what each tone allows.
// Only clear mismatches are reported, as a hint. Tested on the app's 1,555 packaged female clips:
// single syllables ≈2% false alarms, ≈74% of wrong tones caught (2nd vs 3rd tone is the weak spot).
var TONE_NAMES={1:['第一声','high and level','高平 ¯'],2:['第二声','rising','上升 ˊ'],3:['第三声','low / dipping','低降升 ˇ'],4:['第四声','falling','下降 ˋ']};
function toneF0(x,sr){   // → {t:[sec], f:[Hz or 0]} every 10 ms
  // low-pass ~400 Hz (two biquad passes) so YIN locks onto the fundamental, also for low or creaky voices
  var y=new Float32Array(x),w0=2*Math.PI*400/sr,al=Math.sin(w0)/(2*0.7071),cs=Math.cos(w0),a0=1+al,
      b0=(1-cs)/2/a0,b1=(1-cs)/a0,b2=b0,a1=-2*cs/a0,a2=(1-al)/a0;
  for(var pass=0;pass<2;pass++){var x1=0,x2=0,y1=0,y2=0;for(var i=0;i<y.length;i++){var v=y[i],o=b0*v+b1*x1+b2*x2-a1*y1-a2*y2;x2=x1;x1=v;y2=y1;y1=o;y[i]=o;}}
  x=y;
  var W=Math.round(sr*0.04),H=Math.round(sr*0.01),tmin=Math.floor(sr/450),tmax=Math.ceil(sr/65),d=new Float32Array(tmax+1),t=[],f=[],rr=[];
  for(var s=0;s+W+tmax<x.length;s+=H){var e=0;for(var i=0;i<W;i++)e+=x[s+i]*x[s+i];rr.push(Math.sqrt(e/W));}
  var gate=(rr.slice().sort(function(p,q){return p-q;})[Math.floor(rr.length*0.95)]||0)*0.12,k=0;
  for(var s=0;s+W+tmax<x.length;s+=H,k++){
    t.push((s+W/2)/sr);if(rr[k]<gate){f.push(0);continue;}
    for(var tau=1;tau<=tmax;tau++){var sum=0;for(var i=0;i<W;i++){var v=x[s+i]-x[s+i+tau];sum+=v*v;}d[tau]=sum;}
    var run=0,best=-1;for(var tau=1;tau<=tmax;tau++){run+=d[tau];d[tau]=run?d[tau]*tau/run:1;}
    for(var tau=tmin;tau<=tmax;tau++){if(d[tau]<0.2){while(tau+1<=tmax&&d[tau+1]<d[tau])tau++;best=tau;break;}}
    if(best<0){var mn=1;for(var tau=tmin;tau<=tmax;tau++)if(d[tau]<mn){mn=d[tau];best=tau;}if(mn>0.45){f.push(0);continue;}}
    var a=d[best-1]||d[best],b=d[best],c=d[best+1]||d[best],den=a-2*b+c,sh=den?0.5*(a-c)/den:0;
    f.push(sr/(best+sh));}
  // repair octave jumps against a local median, then smooth with a 5-point median
  for(var i=0;i<f.length;i++){if(!f[i])continue;var nb=[];for(var j=Math.max(0,i-6);j<=Math.min(f.length-1,i+6);j++)if(f[j])nb.push(f[j]);nb.sort(function(p,q){return p-q;});var m=nb[nb.length>>1];
    if(f[i]>m*1.7)f[i]/=2;else if(f[i]<m*0.6)f[i]*=2;}
  var g=f.slice();for(var i=0;i<f.length;i++){if(!f[i])continue;var w=[];for(var j=i-2;j<=i+2;j++)if(f[j])w.push(f[j]);w.sort(function(p,q){return p-q;});g[i]=w[w.length>>1];}
  return {t:t,f:g};}
function toneRef(fs){var v=fs.filter(function(x){return x>0;}).sort(function(a,b){return a-b;});return v.length?v[v.length>>1]:0;}
function toneFeat(c){var cut=Math.floor(c.length*0.12);c=c.slice(cut,c.length-cut);if(c.length<5)return null;
  var n=c.length,q=Math.max(1,Math.round(n/4)),avg=function(a){return a.reduce(function(p,v){return p+v;},0)/a.length;};
  return {c:c,s:avg(c.slice(0,q)),e:avg(c.slice(n-q)),mean:avg(c),mn:Math.min.apply(null,c)};}
// true = the curve clearly is NOT tone t. last: final syllable of a phrase (pitch naturally sinks there).
// lvl=false: no trustworthy middle pitch yet, so only the shape is judged, not how high or low it is.
function toneBad(f,t,last,lvl){var sl=f.e-f.s,rise=f.e-f.mn;
  if(t===1)return sl>3.5||(!last&&(-sl>4.5||(lvl&&f.mean<-4.5)));
  if(t===2)return last?(rise<0.5&&sl<-1):(rise<0.6&&sl<0.6);
  if(t===3)return (lvl&&f.mean>0&&f.mn>-2&&rise<3)||(!last&&f.s>0&&-sl>4);
  if(t===4)return sl>-1;}
// nearest typical shape (level, slope, dip) — only used to say what it sounded like
function toneNearest(f,lvl){var v=[f.mean,f.e-f.s,Math.min(f.s,f.e)-f.mn],T={1:[[1.3,0.3,0]],2:[[-4.5,3.3,0.3]],3:[[-5.6,0,0.5],[-4,2,2.5]],4:[[-0.7,-6.5,0]]},best=0,bd=1e9;
  for(var t=1;t<=4;t++)T[t].forEach(function(p){var dd=(lvl?0.15:0)*(v[0]-p[0])*(v[0]-p[0])+(v[1]-p[1])*(v[1]-p[1])+(v[2]-p[2])*(v[2]-p[2]);if(dd<bd){bd=dd;best=t;}});
  return best;}
// expected tones after tone sandhi: 3+3 → 2+3; 一 and 不 change before certain tones; 5 = neutral (not checked)
function toneSandhi(syl){var out=syl.map(function(x){return x.tone;});
  for(var i=0;i<out.length-1;i++){var nx=syl[i+1].tone;
    if(syl[i].tone===3&&nx===3)out[i]=2;
    if(syl[i].ch==='不'&&nx===4)out[i]=2;
    if(syl[i].ch==='一'&&nx>=1&&nx<=5)out[i]=nx===4?2:4;}
  return out;}
// syl: [{ch, tone, t0, t1}] (seconds); x: Float32Array at rate sr → [{ch, want, got, ok}] (ok=false: clear mismatch)
function toneCheck(x,sr,syl){var tr=toneF0(x,sr),want=toneSandhi(syl),own=toneRef(tr.f);if(!own)return [];
  // middle pitch: this recording's own (needs ≥3 syllables to mean much) blended with the learner's running one
  var keep=S.f0ref||0,lvl=!!keep||syl.length>=3,ref=keep&&syl.length>=3?Math.exp((Math.log(keep)+Math.log(own))/2):keep||own;
  if(syl.length>=2)S.f0ref=keep?Math.exp(0.8*Math.log(keep)+0.2*Math.log(own)):own;
  return syl.map(function(y,k){var r={ch:y.ch,want:want[k],got:null,ok:true};if(!(want[k]>=1&&want[k]<=4))return r;
    var c=[];for(var i=0;i<tr.t.length;i++)if(tr.t[i]>=y.t0&&tr.t[i]<=y.t1&&tr.f[i])c.push(12*Math.log(tr.f[i]/ref)/Math.LN2);
    var f=toneFeat(c);if(!f)return r;var last=syl.length>1&&k===syl.length-1;
    r.got=toneNearest(f,lvl);
    if(toneBad(f,want[k],last,lvl)&&r.got!==want[k]&&!toneBad(f,r.got,last,lvl))r.ok=false;
    return r;});}
function tonePinyinNum(py){var m={'ā':1,'á':2,'ǎ':3,'à':4,'ē':1,'é':2,'ě':3,'è':4,'ī':1,'í':2,'ǐ':3,'ì':4,'ō':1,'ó':2,'ǒ':3,'ò':4,'ū':1,'ú':2,'ǔ':3,'ù':4,'ǖ':1,'ǘ':2,'ǚ':3,'ǜ':4};for(var i=0;i<py.length;i++)if(m[py[i]])return m[py[i]];return 5;}
function shPlay(n){if(!shUrls[n])return;try{if(audCur)audCur.pause();if(window.speechSynthesis)speechSynthesis.cancel();}catch(e){}var a=new Audio();a.preload='auto';a.src=shUrls[n];a.volume=1;audCur=a;var p=a.play();if(p&&p.catch)p.catch(function(){toast('播放不了，请检查手机是否静音','Can\u0027t play. Please check whether your phone is on silent.');});}


// ══ DAILY PROGRESS: goal ring, what I learned today, green words, weekly recap ══
var GOAL=30,goalBusy=false;
function keyPct(){var r=srs(),n=0;L1_WORDS.forEach(function(w,i){if(r[KP+'w'+i]&&r[KP+'w'+i].b>=1)n++;});L1_PATS.forEach(function(p,i){if(r[KP+'p'+i]&&r[KP+'p'+i].b>=1)n++;});return Math.round(n/(L1_WORDS.length+L1_PATS.length)*100);}
function dayLog(){var t=ymd(new Date());if(!S.day||S.day.d!==t)S.day={d:t,words:[],p0:keyPct()};return S.day;}
function dayLearn(w){var d=dayLog();if(d.words.indexOf(w)<0)d.words.push(w);}
function goalCheck(){if(goalBusy)return;goalBusy=true;try{
  var xp=prToday().xp,t=ymd(new Date()),d=dayLog();
  S.hist=S.hist||{};S.hist[t]={xp:xp,w:d.words.length};
  var ks=Object.keys(S.hist).sort();if(ks.length>70)ks.slice(0,ks.length-70).forEach(function(k){delete S.hist[k];});
  if(xp>=goalXP()&&S.goalDay!==t){S.goalDay=t;prBumpStreak();setTimeout(goalPop,700);}
  goalTile();}catch(e){}finally{goalBusy=false;}}
function ringSvg(p,size,done){var r=(size-6)/2,c=2*Math.PI*r;
  return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'" aria-hidden="true"><circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="#F7E9DC" stroke-width="5"/>'
    +'<circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="'+(done?'#50843E':'#D28440')+'" stroke-width="5" stroke-linecap="round" stroke-dasharray="'+c+'" stroke-dashoffset="'+(c*(1-Math.min(1,p)))+'" transform="rotate(-90 '+size/2+' '+size/2+')"/></svg>';}
function goalTile(){var el=document.getElementById('qk-ring');if(!el)return;var GOAL=goalXP(),xp=prToday().xp,done=xp>=GOAL;
  el.innerHTML=ringSvg(xp/GOAL,38,done)+'<i>'+(done?'✓':Math.min(99,Math.round(xp/GOAL*100))+'%')+'</i>';el.classList.toggle('done',done);
  var t=document.getElementById('qk-goal-t');if(t)t.textContent=(done?'完成 Done':Math.min(xp,GOAL)+'/'+GOAL+' 颗星')+' · 🔥'+prStreak();}
function todayHtml(){var d=dayLog(),p=keyPct(),h='';
  if(d.words.length)h+='<div class="td-k">今天学会了 <span>Learned today</span> · '+d.words.length+'</div><div class="td-w">'+d.words.slice(-12).map(function(w){return '<button type="button" onclick="speak(\''+w+'\')">'+esc(w)+'</button>';}).join('')+'</div>';
  if(p>d.p0)h+='<div class="td-p">铁蛋视频的重点词 <b>'+d.p0+'% → '+p+'%</b><small>Key expressions in Tyler\'s video</small></div>';
  return h?'<div class="td">'+h+'</div>':'';}
function popShow(html){var el=document.getElementById('pop');el.innerHTML='<div class="pop-card">'+html+'</div>';el.hidden=false;}
function popHide(){var el=document.getElementById('pop');el.hidden=true;el.innerHTML='';}
function goalPop(){setTimeout(function(){olGuideScarf();ollie('happy');},300);popShow('<div class="pop-ring">'+ringSvg(1,96,true)+'<i>✓</i></div><div class="pop-t">今日目标完成！<span>Daily goal reached!</span></div>'
  +'<div class="pop-s">🔥 连续 '+prStreak()+' 天 <span>'+prStreak()+'-day streak</span></div>'+todayHtml()
  +'<button type="button" class="pbtn" onclick="popHide()">太好了 <span>Nice!</span></button>');
  try{confetti(window.innerWidth/2,window.innerHeight*0.35,40);}catch(e){}}
// weekly recap: first visit of a new week shows last week
function weekStart(d){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-((x.getDay()+6)%7));return x;}
function recapCheck(){var ws=ymd(weekStart(new Date()));if(S.recapWeek===ws)return;var first=!S.recapWeek;S.recapWeek=ws;save();if(first)return;
  var a=weekStart(new Date());a.setDate(a.getDate()-7);var from=ymd(a),b=new Date(a);b.setDate(b.getDate()+6);var to=ymd(b);
  var days=0,w=0,xp=0;Object.keys(S.hist||{}).forEach(function(k){if(k>=from&&k<=to){var h=S.hist[k];if(h.xp>0||h.w>0)days++;w+=h.w||0;xp+=h.xp||0;}});
  if(!days)return;
  var t0=a.getTime()/1000,t1=t0+7*86400,cm=0,gm=0;(S.log||[]).forEach(function(e){if(e[0]>=t0&&e[0]<t1){if(e[1]==='weekly-done'||e[1]==='challenge-done')cm++;if(e[1]==='game')gm++;}});
  setTimeout(function(){popShow('<div class="pop-big">📅</div><div class="pop-t">上周回顾 <span>Last week</span></div><div class="rc-grid">'
    +'<div><b>'+days+'</b><span>天 · days</span></div><div><b>'+w+'</b><span>个新词 · new words</span></div><div><b>'+xp+'</b><span>星星</span></div><div><b>'+(cm+gm)+'</b><span>评论和游戏 · posts &amp; games</span></div></div>'
    +'<div class="pop-s">新的一周，继续加油！ <span>Keep it going this week!</span></div><button type="button" class="pbtn" onclick="popHide()">开始 <span>Let\'s go</span> →</button>');},900);}


// ── Teacher audio check: open the site with ?audiocheck to listen to every key clip in both voices ──
function audioCheck(){var it=[],seen={};var add=function(g,zh,py){if(!zh||seen[zh])return;seen[zh]=1;it.push([g,zh,py||'']);};
  ['待','溜','太溜','一行','发帖','帖','似的','觉着','寻思','大爷','老婆','头发','染发','弹幕','露脸','眼熟','还是','得'].forEach(function(w){var e=getEntry(w);if(e)add('多音字 Tricky readings',w,e.py);});
  L1_WORDS.forEach(function(w){add('Lesson 1 重点词',w[0],w[1]);});
  SITE_WORDS.forEach(function(w){add('小红书常用词',w[0],w[1]);});
  WEEKLY.forEach(function(w){w.words.forEach(function(x){add('每周一帖',x[0],x[1]);});add('每周一帖',w.text.replace(/\[[^\]]*\]/g,''),'');});
  SCRIPT.forEach(function(L){add('字幕原句',L.zh,'');});
  var h='<div class="ac"><div class="ac-h">语音检查 Audio check <button type="button" onclick="document.querySelector(\'.ac\').remove()">✕</button></div><div class="ac-n">点 ▶ 听，读错的点「✗」，最后复制清单发给 Claude。</div>',g='';
  it.forEach(function(x,i){if(x[0]!==g){g=x[0];h+='<div class="ac-g">'+esc(g)+'</div>';}
    h+='<div class="ac-r" id="ac'+i+'"><div class="ac-t"><b>'+esc(x[1])+'</b><i>'+esc(x[2])+'</i></div><button type="button" onclick="acPlay('+i+',\'f\')">▶女</button><button type="button" onclick="acPlay('+i+',\'m\')">▶男</button><button type="button" class="ac-x" onclick="this.parentNode.classList.toggle(\'bad\')">✗</button></div>';});
  h+='<button type="button" class="pbtn" onclick="acCopy()">复制读错的 Copy the wrong ones</button><div id="ac-out"></div></div>';
  window._ac=it;document.body.insertAdjacentHTML('beforeend',h);}
function acPlay(i,v){var old=VOICE;VOICE=v;speak(window._ac[i][1]);VOICE=old;}
function acCopy(){var L=[];document.querySelectorAll('.ac-r.bad').forEach(function(r){var x=window._ac[+r.id.slice(2)];L.push(x[1]);});var t=L.length?'读错的：'+L.join('、'):'全部读对了';
  document.getElementById('ac-out').textContent=t;try{navigator.clipboard.writeText(t).catch(function(){});}catch(e){}}
if(/[?&]audiocheck/.test(location.search))setTimeout(audioCheck,800);


// ══ PRACTICE VIDEOS: more challenge videos after Tyler's. Content comes from content.json → "videos". ══
var VIDEOS=[],VWORDS={},vdCur=null,vdStep=0,VD_STG={'预告':'Preview','打招呼':'Greeting','动机':'Motivation','挑战设定':'Challenge set-up','准备':'Preparation','挑战过程':'Challenge process','结果':'Result','结尾':'Closing'};
var VD_STEPS=[['看视频','Watch'],['关键句','Key lines'],['生词','Words'],['语法','Grammar'],['结构题','Structure']];
function vidList(){return VIDEOS.filter(function(v){return v&&v.id&&(!v.draft||TEACHER);});}
function vidState(id){S.vid=S.vid||{};return S.vid[id]||(S.vid[id]={});}
function vidDone(id){var v=VIDEOS.filter(function(x){return x.id===id;})[0],st=vidState(id);if(!v)return false;var q=v.questions||[];return !!st.seen&&(!q.length||(st.q&&q.every(function(_,i){return st.q[i]!=null;})));}
function vidItems(){var out=[];vidList().forEach(function(v){
  (v.words||[]).forEach(function(w,i){var ex=w[3]?{zh:w[3],en:w[4]||'',vid:v.id}:null;
    if(!ex)(v.lines||[]).some(function(L){if(L.zh.indexOf(w[0])>=0){ex={zh:L.zh,en:L.en||'',vid:v.id};return true;}});
    out.push({k:v.id+'w'+i,t:'w',vid:v.id,zh:w[0],py:w[1],en:w[2],ex:ex});});
  (v.patterns||[]).forEach(function(p,i){out.push({k:v.id+'p'+i,t:'p',vid:v.id,zh:p.zh,py:'',en:p.en,ex:p.ex?{zh:p.ex,en:p.ex_en||'',vid:v.id}:null,frags:p.frags||String(p.zh).split(/……|…/).filter(Boolean)});});});
  return out;}
function lineOf(x){if(x.ex)return x.ex;return x.line?rdExample(x.line,x.frags?x.frags[0]:x.zh):null;}
function lineMk(L){return L.plain?esc(L.zh):L.vid?vidMk(L.zh,L.vid):scMarkup(L.n,L.zh);}
function vidMk(zh,id){var v=VIDEOS.filter(function(x){return x.id===id;})[0],marks=new Array(zh.length).fill('');if(!v)return esc(zh);var R=srs();
  (v.words||[]).forEach(function(w,wi){var c=(R[id+'w'+wi]&&R[id+'w'+wi].b>=1)?'kw ok':'kw',i=zh.indexOf(w[0]);while(i>=0){for(var k=0;k<w[0].length;k++)marks[i+k]=marks[i+k]||c;i=zh.indexOf(w[0],i+w[0].length);}});
  var h='',cur=null,buf='';for(var i=0;i<zh.length;i++){if(marks[i]!==cur){if(buf)h+=cur?'<span class="'+cur+'">'+esc(buf)+'</span>':esc(buf);buf='';cur=marks[i];}buf+=zh[i];}
  if(buf)h+=cur?'<span class="'+cur+'">'+esc(buf)+'</span>':esc(buf);return h;}
function syncVideos(){VWORDS={};vidList().forEach(function(v){(v.words||[]).forEach(function(w){VWORDS[w[0]]=[w[1],w[2]];});});
  var P1=(PATH_FULL||PATH)[1];P1.tasks=P1.tasks.filter(function(t){return t.k.indexOf('vid-')!==0;});}
function vtOpen(t){try{return (JSON.parse(sessionStorage.getItem('navcsm-vt')||'{}'))[t];}catch(e){return false;}}
function vtSave(el){try{var o=JSON.parse(sessionStorage.getItem('navcsm-vt')||'{}');o[el.getAttribute('data-t')]=el.open;sessionStorage.setItem('navcsm-vt',JSON.stringify(o));}catch(e){}}
var VD_CN=['','一','二','三','四'];
function coreVid(n){return vidList().filter(function(v){return v.core===n;})[0];}
function renderChallengeVideoHub(){renderCatalog();}
function goVideo(id){var v=vidList().filter(function(x){return x.id===id;})[0];if(!v)return;vdCur=v;var st=vidState(id);vdStep=Math.min(st.step||0,VD_STEPS.length-1);setLvBadge(0);renderVideo();show('s-video');logEv('video',id);}
function vdGo(n){vdStep=Math.max(0,Math.min(n,VD_STEPS.length-1));var st=vidState(vdCur.id);st.step=vdStep;if(vdStep>0)st.seen=true;save();renderVideo();window.scrollTo(0,0);hbRefresh();}
function renderVideo(){var v=vdCur,st=vidState(v.id),i=vidList().indexOf(v),h='',lite=!(v.lines&&v.lines.length),STP=lite?[['看视频','Watch'],['想一想','Think']]:VD_STEPS;if(lite&&vdStep>1)vdStep=1;var sx=lite&&vdStep>=1?4:vdStep;
  h+='<div class="chip">'+(v.core?'精讲视频'+VD_CN[v.core]+' · In-depth video '+v.core:'更多视频 · 自主学习和练习 ')+(v.draft?' · 草稿 Draft':'')+'</div>';
  h+='<div class="vd-steps">'+STP.map(function(x,k){return '<button type="button" class="'+(k===vdStep?'on':(k<vdStep?'done':''))+'" onclick="vdGo('+k+')"><b>'+(k<vdStep?'✓':k+1)+'</b><span>'+x[0]+'</span></button>';}).join('')+'</div>';
  var nxt=function(lbl,en){return '<button type="button" class="pbtn vd-next" onclick="vdGo('+(vdStep+1)+')">'+lbl+' <span>'+en+'</span> →</button>';};
  if(sx===0){
    h+='<div class="vd-card"><div class="vd-t">'+esc(v.title||'')+'</div>'+(v.creator?'<div class="vd-by">'+esc(v.creator)+'</div>':'')
      +(v.intro?'<div class="vd-intro" data-en="'+escAttr(v.intro_en||'')+'">'+esc(v.intro)+'</div>':'')
      +(v.think?'<div class="vd-intro vd-think" data-en="'+escAttr(v.think_en||'')+'">💡 '+esc(v.think)+'</div>':'')+(v.link?'<a class="pbtn vd-watch" href="'+escAttr(v.link)+'" target="_blank" rel="noopener">▶ 在小红书看 <span>Watch on Xiaohongshu</span></a>':'')+'</div>'
      +nxt('看完了','Done watching');}
  else if(sx===1){
    h+='<div class="rd-tools"><button type="button" class="rd-tool'+(st.en?' on':'')+'" onclick="vidState(vdCur.id).en=!vidState(vdCur.id).en;save();renderVideo()">🌐 English</button></div><div class="rd-chat">'
      +(v.lines||[]).map(function(L,k){var sd=(L.stage&&(k===0||v.lines[k-1].stage!==L.stage))?'<div class="vd-stage"><span>'+esc(L.stage)+'<span class="en-x"> '+(VD_STG[L.stage]||'')+'</span></span></div>':'';return sd+'<div class="rd-msg vd-line'+(st.en?' en-on':'')+'" id="vl-'+k+'"><span class="rd-av" style="background:#5C949C">'+esc((L.sp||'博').charAt(0))+'</span><div class="rd-bub">'+(L.sp?'<div class="rd-sp">'+esc(L.sp)+'</div>':'')
        +(L.orig?'<div class="sc-orig">英文原话 Said in English: '+esc(L.orig)+'</div>':'')+'<div class="sc-zh">'+vidMk(L.zh,v.id)+'</div>'+(L.act?'<div class="sc-act">（'+esc(L.act)+'）</div>':'')+'<div class="sc-en">'+esc(L.en||'')+(L.acte?' <i>('+esc(L.acte)+')</i>':'')+'</div><div class="rd-acts"><button type="button" class="sc-btn" onclick="speak(vdCur.lines['+k+'].zh)">🔊</button><button type="button" class="sc-btn en" onclick="document.getElementById(\'vl-'+k+'\').classList.toggle(\'en-on\')">EN</button></div></div></div>';}).join('')+'</div>'
      +nxt('下一步：生词','Next: words');}
  else if(sx===2){
    h+='<div class="vd-list">'+(v.words||[]).map(function(w){var on=vocabSaved().indexOf(w[0])>=0;return '<div class="lk-row"><button type="button" class="lk-say" onclick="speak(\''+w[0]+'\')">'+esc(w[0])+'</button><div class="lk-b"><i>'+esc(w[1])+'</i><small>'+esc(w[2])+'</small></div></div>';}).join('')+'</div>'
      +'<button type="button" class="sbtn" onclick="prDeck=\'vid:'+v.id+'\';S.book=prDeck;save();goCards();startRound()">🔥 练这些词 <span style="font-weight:500;color:var(--ink3)">Practise these words</span></button>'
      +nxt('下一步：语法','Next: grammar');}
  else if(sx===3){
    h+=(v.patterns||[]).map(function(p,k){return '<div class="vd-pat"><div class="vd-pz">'+esc(p.zh)+' <i class="en-x">'+esc(p.en)+'</i></div>'+(p.note?'<div class="vd-pn" data-en="'+escAttr(p.note_en||'')+'">'+esc(p.note)+'</div>':'')
      +(p.ex?'<div class="vd-pe"><span class="sc-zh">'+vidMk(p.ex,v.id)+'</span> <button type="button" class="sc-btn" onclick="speak(vdCur.patterns['+k+'].ex)">🔊</button><div class="sc-en">'+esc(p.ex_en||'')+'</div></div>':'')+'</div>';}).join('')
      +nxt('下一步：结构题','Next: structure questions');}
  else{
    var qs=v.questions||[];st.q=st.q||{};
    h+=qs.map(function(q,k){var pk=st.q[k];return '<div class="wk-step"><div class="vd-qk">'+({genre:'结构 Structure',vocab:'词汇 Words',grammar:'语法 Grammar',mode:'听到·读到·看到 Hear·read·see'}[q.type]||'问题 Question')+'</div><div class="rd-q" data-en="'+escAttr(q.en||'')+'">'+esc(q.zh)+'</div><div class="rd-opts">'
      +q.opts.map(function(o,j){return '<button type="button" class="rd-opt'+(pk!=null?(j===q.ans?' ok':(j===pk?' no':' dim')):'')+'"'+(pk!=null?' disabled':'')+' onclick="vdPick('+k+','+j+')">'+esc(o[0])+(pk!=null&&o[1]?'<small class="wk-oe">'+esc(o[1])+'</small>':'')+'</button>';}).join('')+'</div>'
      +(pk!=null&&q.why?'<div class="vd-why" data-en="'+escAttr(q.why_en||'')+'">'+(pk===q.ans?'🎉 ':'💡 ')+esc(q.why)+'</div>':'')+'</div>';}).join('');
    if(vidDone(v.id))h+='<div class="wk-done">🎉 这条视频完成了！ <span>Video done!</span></div><button type="button" class="pbtn" onclick="goDiscover(true)">返回发现 <span>Back to Discover</span> →</button>';}
  var b=document.getElementById('vd-body');b.innerHTML=h;addEnToggles(b);scheduleWrap();}
function vdPick(k,j){var st=vidState(vdCur.id);st.q=st.q||{};if(st.q[k]!=null)return;st.q[k]=j;var q=vdCur.questions[k];
  if(j===q.ans){fxJudge(true);var d=prToday();d.xp+=5;S.xp=(S.xp||0)+5;}else fxJudge(false);prBumpStreak();save();renderVideo();renderHub();}

// ── TASK NAV: every task can go to the previous or next task, or back to this unit's home ──
var SCR_KEY={'s-l1':'watch','s-script':'script','s-cards':'cards','s-games':'games','s-quiz':'quiz','s-staging':'stage','s-staging-summary':'stage','s-modes':'modes','s-choices':'choices',
  's-l2':'read','s-likes':'likes','s-cmp':'cmp','s-postintro':'anat','s-plan':'plan','s-post':'post','s-write':'write','s-reply':'write','s-peer':'peer','s-write-summary':'review','s-aud':'aud'};
function scrTask(id){var k=SCR_KEY[id];if(!k)return null;for(var a=0;a<PATH.length;a++)for(var b=0;b<PATH[a].tasks.length;b++)if(PATH[a].tasks[b].k===k)return [a,b];return null;}
var SCR_TASK=new Proxy({},{get:function(_,id){return scrTask(id);}});
function flatTasks(){var a=[];PATH.forEach(function(lv,x){lv.tasks.forEach(function(t,y){a.push([x,y]);});});return a;}
function curTaskIdx(id){if((id==='s-games'||id==='s-cards')&&NAV_ROOT==='s-prac')return -1;var m=SCR_TASK[id];if(id==='s-video'&&vdCur&&PATH[1]){var a=PATH[1].tasks.map(function(t){return t.k;}).indexOf('vid-'+vdCur.id);m=a>=0?[1,a]:null;}if(!m)return -1;var f=flatTasks();for(var i=0;i<f.length;i++)if(f[i][0]===m[0]&&f[i][1]===m[1])return i;return -1;}
var TN_L='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    TN_R='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>',
    TN_H='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>';
function renderTaskNav(id){var nav=document.getElementById('tasknav');if(!nav)return;var i=curTaskIdx(id);document.body.classList.toggle('tasknav-on',i>=0);if(i<0)return;
  var f0=flatTasks(),m=f0[i],t0=PATH[m[0]].tasks[m[1]];S.visit=S.visit||{};if(!S.visit[t0.k]){S.visit[t0.k]=1;save();}
  var f=flatTasks(),p=f[i-1],n=f[i+1],T=function(x){return PATH[x[0]].tasks[x[1]];};
  nav.innerHTML='<button type="button" class="tn-b tn-prev"'+(p?'':' disabled')+' onclick="taskStep(-1)">'+TN_L+'<span><small>上一个 Previous</small><b>'+(p?esc(T(p).n):'—')+'</b></span></button>'
    +'<button type="button" class="tn-home" onclick="backToHub()" aria-label="任务列表 All tasks">'+TN_H+'<small>任务列表</small></button>'
    +'<button type="button" class="tn-b tn-next'+(t0.done()?' tn-ready':'')+'" onclick="taskStep(1)"><span><small>下一个 Next</small><b>'+(n?esc(T(n).n):(UNIT_MODE?'项目回顾':'课程目录'))+'</b></span>'+TN_R+'</button>';
  if(!tdShow||tdShow.id!==id)tdShow={id:id,done:!!t0.done()};renderTaskHead(id,m);}
var TASK_DO={
 's-l1':['先把视频完整看一遍，看完回来点下面的按钮。','Watch the whole video once, then come back and tap the button below.'],
 's-script':['听完一句自动暂停。点麦克风跟读，段末可做小测。','Listen one sentence at a time. Read it aloud, then try the quick check.'],
 's-cards':['练一练这条视频里的生词，练完一轮就可以去下一步。','Practise the words from this video. After one round you can go on.'],
 's-games':['选一个游戏玩一局，玩完点「下一个」。','Pick a game and play one round, then tap “Next”.'],
 's-quiz':['每题选一个答案，不确定可以回去看视频或文字稿。5 题都答完就完成了。','Choose one answer for each question; you can check the video or transcript. You are done when all 5 are answered.'],
 's-staging':['先看这条视频的阶段，再把每个阶段和片段配对，最后点「检查我的答案」。','First read the stages of this video, then match each stage with a clip, then tap “Check my answers”.'],
 's-staging-summary':['看看每个阶段常用的表达，看完点最下面的按钮。','Look at the expressions each stage uses, then tap the button at the bottom.'],
 's-modes':['每条选：是有人说的，屏幕上的字，还是画面里的动作。5 题都做完，点最下面的「下一步」。','For each one, choose: said by someone, text on the screen, or an action in the picture. When all 5 are done, tap “Next” at the bottom.'],
 's-cmp':['三个视频放在一起比：哪些一定有，哪些可以选。最后一题写下你的想法。','Compare the three videos: what every one has, and what is optional. Jot down your thoughts on the last one.'],
 's-choices':['每题选一个答案，看看博主为什么这样拍。最后一题是开放题，可以先写下想法，课上讨论。','Choose an answer for each question about the creator’s choices. The last one is open: jot down your thoughts for class.'],
 's-plan':['写下你的「不同」，选一个方向，定好成功标准。下面的提示写稿和拍视频时用得上。','Write down what makes you different, choose a direction, and set your success criteria. The tips below help when you write and film.'],
 's-aud':['读一条同学的评论，想想对方看懂了什么。试着回复，或修改原帖中的一句话。','Read a classmate’s comment. What came across? Write a reply or revise one line in your post.'],
 's-postintro':['点一点铁蛋笔记的每个部分，看完点「下一步」。','Tap each part of Tiedan’s note, then tap “Next”.'],
 's-post':['按视频的阶段写好字幕稿，检查预览，再提交到班级墙。','Write your script stage by stage, check the preview, then submit it to the class wall.'],
 's-l2':['先读这一轮要找什么，点「开始」，再点 3 条对的弹幕。','Read what to find this round, tap “Start”, then tap 3 matching danmu.'],
 's-likes':['这条评论为什么点赞最多？选好原因，点「确定」。','Why did this comment get the most likes? Choose your reasons, then tap “Confirm”.'],
 's-write':['给铁蛋的<b>视频</b>写一条评论（不是回复别人）。','Write a comment on Tiedan’s <b>video</b> (not a reply to someone).'],
 's-reply':['这次是<b>回复别人</b>：点一条评论下面的「回复」，回那位网友一句。','This time, <b>reply to someone</b>: tap “Reply” under a comment and answer that person.'],
 's-write-summary':['看看网友会怎么回应你的评论，看完点「下一个」。','See how people might respond to your comment, then tap “Next”.'],
 's-peer':['打开班级墙，评论两位同学，再回复一条别人的评论。','Open the class wall, comment on two classmates, and reply to one comment.']
};
function taskMiss(k){
  if(k==='quiz'){var n=Qs.filter(function(_,i){return !(S.qPick&&S.qPick[i]!=null);}).length;return ['还有 '+n+' 题没答',n+' question'+(n>1?'s':'')+' left'];}
  if(k==='stage')return ['还没配对并检查','You haven’t matched and checked yet'];
  if(k==='cmp'){var c2=cmpLeft();return ['还有 '+c2+' 题没选',c2+' left to choose'];}
  if(k==='choices'){var c=ccLeft();return ['还有 '+c+' 题没选',c+' left to choose'];}
  if(k==='plan')return ['还没填完 1–3 题','Questions 1–3 are not finished'];
  if(k==='modes'){var m=MODEQ.length-(S.modeVer===5&&S.modePicks?Object.keys(S.modePicks).length:0);return ['还有 '+m+' 题没选',m+' left to choose'];}
  if(k==='script')return ['还没完成听读','You haven’t finished listening and reading.'];
  return ['这一步还没做完','This step isn’t finished yet'];}
var tdShow=null,tdSkipArm=0;
function renderTaskHead(id,m){var sc=document.getElementById(id);if(!sc)return;var h=sc.querySelector(':scope > .task-head');
  var L=PATH[m[0]],tx=TASK_DO[id];setLvBadge(L.unit&&['write','peer','aud'].includes(L.tasks[m[1]].k)?3:L.lv);if(!tx){if(h)h.remove();return;}
  if(!h){h=document.createElement('div');h.className='task-head';var c=sc.querySelector(':scope > .chip');if(c)c.after(h);else sc.prepend(h);}
  var dots=L.tasks.map(function(t,j){return '<i class="'+(j===m[1]?'on':(t.done()?'ok':''))+'"></i>';}).join('');
  var tk=L.tasks[m[1]]||{};
  h.innerHTML='<div class="th-step"><span>'+esc(L.t.split(' · ')[0])+(tk.n?' · <b class="th-name">'+esc(tk.n)+'</b>':'')+' · 第 '+(m[1]+1)+' / '+L.tasks.length+' 步<span class="en-x" style="display:inline;margin-left:4px"> Step '+(m[1]+1)+' of '+L.tasks.length+'</span></span><span class="th-dots">'+dots+'</span></div>'
    +'<div class="th-do"><b>要做什么</b>'+tx[0]+'<span class="en-x">'+tx[1]+'</span></div>';}
function taskDoneWatch(){var id=(document.querySelector('.screen.on')||{}).id,i=curTaskIdx(id);if(i<0||!tdShow||tdShow.id!==id)return;
  var f=flatTasks(),m=f[i],t=PATH[m[0]].tasks[m[1]],d=!!t.done(),nx=document.querySelector('#tasknav .tn-next');
  if(nx)nx.classList.toggle('tn-ready',d);
  if(d&&!tdShow.done){tdShow.done=true;var n=f[i+1],nm=n?PATH[n[0]].tasks[n[1]]:null;
    var sdn=0;try{sdn=+localStorage.getItem('navcsm-stepdone')||0;localStorage.setItem('navcsm-stepdone',sdn+1);}catch(e){}
    if(sdn<2)setTimeout(function(){guideSay('happy','这一步完成了！点右下角「下一个'+(nm?'：'+nm.n:'')+'」继续。','This step is done! Tap “Next'+(nm?': '+nm.en:'')+'” at the bottom right.',7000);},900);
    var m2=document.querySelector('#'+id+' > .task-head');if(m2)renderTaskHead(id,m);}}
function taskStep(d){var id=(document.querySelector('.screen.on')||{}).id,i=curTaskIdx(id),f=flatTasks(),j=i+d;
  dmTimers.forEach(function(t){clearTimeout(t);clearInterval(t);});dmTimers=[];
  if(j<0){backToHub();return;}if(j>=f.length){if(UNIT_MODE)showWriteSummary();else goChallengeVideos();return;}
  var x=f[j],t=PATH[x[0]].tasks[x[1]];S.visit=S.visit||{};S.visit[t.k]=1;save();setLvBadge(PATH[x[0]].lv);t.go();}
// ── GUIDE CHARACTER 奥莉 Ollie ─────────────────────────────────────
var GUIDE_TIPS={
  's-home':['你好，我是奥莉，你的学习小助手。需要提示时点右下角的我；我也会在关键步骤主动提醒。点「继续学习」接着上次，或在下面选课程。','Hi, I\u0027m Ollie, your study buddy. Tap me in the lower-right whenever you need a hint; I\u0027ll also guide you at key steps. Tap “Continue” to pick up where you left off, or choose a lesson below.'],
  's-units':['每个单元学一种帖子。现在开放第 1 单元，更多即将推出！','Each unit learns one type of post. Unit 1 is open now; more are coming soon!'],
  's-hub':['这里是课程首页，可以继续上次的任务，也可以展开课程卡片选择学习内容。','This is the course home. Continue your last task or expand a lesson card to choose what to study.'],
  's-video-hub':['这里是 Unit 1 的精讲视频目录。下方「更多视频」是拓展内容，可以自己学习和练习。点标题旁边的奥莉，她会跟你打个招呼。','This is the guided video list inside Unit 1. More videos below are for independent study and practice. Tap Ollie beside the title to say hello.'],
  's-l1':['先把视频完整看一遍。看完以后，我会给你几个问题，带着问题再看一遍。','First watch the whole video once. After you finish, I\u0027ll give you a few questions; watch it again with the questions.'],
  's-quiz':['先读题目，再选最合适的答案。题目里的生词可以点一下，选项里的词按住就能查意思。','Read the question, then choose the best answer. Tap an unfamiliar word in the question, or press and hold a word in an answer to look it up.'],
  's-staging':['把左边的视频阶段和右边对应的片段连起来；点一个阶段，再点匹配的片段。','Match each video stage on the left with a clip on the right: tap a stage, then its matching clip.'],
  's-staging-summary':['你已经会看挑战类视频的结构了！接下来看看视频里的意思是怎么表达的。','You can already read the structure of a challenge video! Next, let\u0027s see how meaning is shown in the video.'],
  's-modes':['想一想：它是有人说的，屏幕上的字，还是画面里的动作？','Think: is it said by someone, text on the screen, or an action in the picture?'],
  's-l2':['弹幕很快！先看清这一轮要找什么。','The danmu are fast! First see clearly what to find in this round.'],
  's-l1menu':['Lesson 2 有三个任务，想先做哪个都可以。','Lesson 2 has three tasks; you can do whichever first.'],
  's-l2menu':['Lesson 4 的任务可以随便选，做完的会打勾。最后别忘了去班级墙给同学评论！','Lesson 4 tasks can be done in any order; finished ones get a tick. Finally, don\u0027t forget to go to the class wall and comment on classmates!'],
  's-postmenu':['Lesson 3 要你自己当博主：先看一条视频笔记怎么做，再做你自己的。','Lesson 3 asks you to be a creator yourself: first see how a video note is made, then make your own.'],
  's-cmp':['只看一条视频，会以为所有阶段都必须有。比一比三条，就知道哪些可以自己选。','From one video you might think every stage is required. Compare three and you see which ones are your choice.'],
  's-choices':['结构只是开始。想想博主为什么这样拍：跟谁说话、突出什么、用了什么「不同」。','Structure is only the start. Think about why the creator films it this way: whom he talks to, what he highlights, what difference he uses.'],
  's-plan':['你和中国观众有什么不一样？这正是你的视频好看的地方。','What makes you different from Chinese viewers? That is exactly what can make your video work.'],
  's-aud':['评论区会告诉你观众怎么理解你的视频。和你想的一样吗？','The comments show how viewers read your video. Is it what you expected?'],
  's-postintro':['看看铁蛋的视频笔记分成哪几部分，等会儿你的视频笔记也照这个结构写。','See which parts Tiedan\u0027s video note has; later, write your video note in this structure too.'],
  's-post':['先按视频阶段写好字幕稿，再检查预览；准备好后可以提交到班级墙。','Write your subtitle script by video stage, then review the preview. When it is ready, submit it to the class wall.'],
  's-likes':['这条评论为什么点赞最多？可以多选。','Why did this comment get the most likes? You can choose more than one.'],
  's-reply':['点一条评论下的「回复」，写一句就好。','Tap “回复” (Reply) under a comment; one sentence is enough.'],
  's-write':['看完例子，去问卷写评论和回复。','After reading the examples, go to the form and write your comment and reply.'],
  's-write-summary':['打开作品集，对照自己的初稿和读者反馈。','Check your draft and reader feedback in your portfolio.'],
  's-result':['做得好！休息一下再继续。','Well done! Take a break and then continue.'],
  's-report':['写上名字，截图或存成 PDF 交给老师。','Write your name, take a screenshot or save as PDF, and hand it to the teacher.']
};
var guideTimer=null,guideSeen=(function(){try{return JSON.parse(localStorage.getItem('navcsm-guide')||'{}');}catch(e){return {};}})(),guideCur='s-hub',guideLastHit=0;

var DOG_HTML='<span class="dg" aria-hidden="true"><i class="dg-tl" style="background-image:var(--dg-tail)"></i><i class="dg-b" style="background-image:var(--dg-body)"></i><i class="dg-b dg-sc" style="background-image:var(--dg-scarfb)"></i><span class="dg-h"><i style="background-image:var(--dg-head)"></i><i class="dg-lid" style="background-image:var(--dg-lids)"></i><i class="dg-hp" style="background-image:var(--dg-happy)"></i><i class="dg-m" style="background-image:var(--dg-mouth)"></i><b class="dg-st"></b><b class="dg-st"></b><b class="dg-st"></b><b class="dg-st"></b><b class="dg-toy"></b></span><i class="dg-b dg-sc" style="background-image:var(--dg-scarf)"></i><span class="dg-z"><b>Z</b><b>z</b><b>z</b></span></span>';
function ollieAct(el,act,ms){if(!el)return;if(typeof el==='string')el=document.querySelector(el);if(!el)return;var d=el.classList.contains('dg')?el:el.querySelector('.dg');if(!d)return;
  if(act===d._last&&Date.now()-(d._lt||0)<500)return;d._last=act;d._lt=Date.now();if(act==='toy'){d.style.setProperty('--ol-ball','var(--ol-ballA)');}d.classList.remove('talk','shake','nod','happy','tilt','sad','look','lookR','sleep','yay','toy');void d.offsetWidth;d.classList.add(act);clearTimeout(d._rt);if(act==='toy')d._rt=setTimeout(function(){olRoll(d);},1380);clearTimeout(d._t);
  d._t=setTimeout(function(){d.classList.remove(act);},ms||({talk:2000,tilt:1700,sad:2200,yay:1300,toy:1600}[act]||1000));}

function olSay(d,cn,en){var old=document.getElementById('ol-say');if(old)old.remove();var r=d.getBoundingClientRect(),b=document.createElement('div');b.id='ol-say';b.className='ol-say';b.setAttribute('role','status');
  b.innerHTML=esc(cn)+'<span>'+esc(en)+'</span>';document.body.appendChild(b);var w=b.offsetWidth;b.style.left=Math.max(8,Math.min(window.innerWidth-w-8,r.left+r.width/2-w+24))+'px';b.style.top=Math.max(8,r.top-b.offsetHeight-6)+'px';
  requestAnimationFrame(function(){b.classList.add('in');});ollieAct(d,'talk',1600);setTimeout(function(){b.classList.remove('in');setTimeout(function(){b.remove();},300);},2600);}
function olRoll(d){if(!FX_OK)return;var b=d.querySelector('b.dg-toy');if(!b)return;var r=b.getBoundingClientRect();if(!r.width)return;
  var dr=d.getBoundingClientRect(),sz=Math.max(24,r.width*1.3),x0=r.left+r.width/2-sz/2,y0=r.top+r.height/2-sz/2,ground=dr.bottom-sz*.95,dx=-Math.min(200,Math.max(60,dr.left-24)),turns=dx/(Math.PI*sz)*360;
  var e=document.createElement('div');e.className='ol-ball';e.setAttribute('role','button');e.setAttribute('aria-label','奥莉的小球 Ollie\u0027s ball');
  e.style.cssText='left:'+x0+'px;top:'+y0+'px;width:'+sz+'px;height:'+sz+'px;background-image:'+getComputedStyle(d).getPropertyValue('--ol-ball').trim().replace(/^var\((--[\w-]+)\)$/,function(m,v){return getComputedStyle(document.documentElement).getPropertyValue(v);});
  document.body.appendChild(e);var fy=ground-y0;olSay(d,'送你球球，加油！','I\u0027m giving you a ball. Keep it up!');
  var an=e.animate([{transform:'translate(0,0) rotate(0)'},{transform:'translate('+dx*.06+'px,'+fy+'px) rotate('+turns*.06+'deg)',offset:.22},{transform:'translate('+dx*.16+'px,'+(fy-sz*.7)+'px) rotate('+turns*.16+'deg)',offset:.34},{transform:'translate('+dx*.26+'px,'+fy+'px) rotate('+turns*.26+'deg)',offset:.46},{transform:'translate('+dx*.34+'px,'+(fy-sz*.22)+'px) rotate('+turns*.34+'deg)',offset:.53},{transform:'translate('+dx*.42+'px,'+fy+'px) rotate('+turns*.42+'deg)',offset:.6},{transform:'translate('+dx+'px,'+fy+'px) rotate('+turns+'deg)'}],{duration:1500,easing:'cubic-bezier(.25,.6,.4,1)',fill:'forwards'});
  var gone=false;function bye(){if(gone)return;gone=true;e.style.transition='opacity .4s';e.style.opacity='0';setTimeout(function(){e.remove();},450);}
  e.addEventListener('click',function(ev){ev.stopPropagation();e.animate([{transform:'translate('+dx+'px,'+fy+'px) rotate('+turns+'deg) scale(1)'},{transform:'translate('+dx+'px,'+(fy-sz)+'px) rotate('+turns+'deg) scale(1.25)'},{transform:'translate('+dx+'px,'+fy+'px) rotate('+turns+'deg) scale(.6)',opacity:0}],{duration:450,fill:'forwards'});gone=true;setTimeout(function(){e.remove();},460);ollie('yay');});
  setTimeout(bye,5000);}
function ollie(act,ms){ollieAct('#guide-av',act,ms);}
document.addEventListener('click',function(e){var d=e.target.closest&&e.target.closest('.dg');if(d&&!d.closest('#guide-av'))ollieAct(d,'happy');});

// ── 奥莉 poses & scarf colours ──
// 围巾颜色 = 当前课的颜色: L1 赭橙 / L2 青 / L3 红 / L4 草绿; 今日目标完成 = 金色
var OL_SC=['','','',''];
function olScarf(el,cls){if(!el)return;var d=el.classList&&el.classList.contains('dg')?el:el.querySelector&&el.querySelector('.dg');if(!d)return;
  ['sc-ember','sc-teal','sc-sage','sc-gold','sc-blue','sc-pink'].forEach(function(c){d.classList.remove(c);});if(cls)d.classList.add(cls);}
function olGold(){return false;}
function olGuideScarf(){var id=(document.querySelector('.screen.on')||{}).id,t=(typeof SCR_TASK!=='undefined')&&SCR_TASK[id];
  olScarf(document.getElementById('guide-av'),olGold()?'sc-gold':(t?OL_SC[t[0]]:''));}
function olPeek(root){(root||document).querySelectorAll('.screen.on .ol-peek:not(.up)').forEach(function(p,i){setTimeout(function(){p.classList.add('up');var d=p.querySelector('.dg');if(d)setTimeout(function(){ollieAct(d,Math.random()<.5?'look':'tilt',1800);},700);},500+i*400);});}
var olPeekSeed=Math.floor(Math.random()*20),olPeekDog=('0'+(olPeekSeed+1)).slice(-2);function olPeekSrc(){return './dog-variants/'+(olPeekDog==='08'?'dog-08-clean.webp':('dog-'+olPeekDog+'.webp'));}
// Peeking dogs on cards are switched off to keep pages calm; Ollie in the corner stays.
var OL_PEEK_ON=false;
function olPeekHtml(){if(!OL_PEEK_ON)return '';return '<span class="ol-peek up" aria-hidden="true"><img class="dog-variant" src="'+olPeekSrc()+'" alt=""></span>'; }
function olPeekButtonHtml(){if(!OL_PEEK_ON)return '';return '<button type="button" class="ol-peek ol-peek-btn up" onclick="playPeekDog(this)" aria-label="和奥莉玩一下 Play with Ollie"><img class="dog-variant" src="'+olPeekSrc()+'" alt=""></button>'; }
function playPeekDog(btn){if(!btn||btn.classList.contains('play'))return;btn.classList.remove('play');void btn.offsetWidth;btn.classList.add('play');clearTimeout(btn._peekTimer);btn._peekTimer=setTimeout(function(){btn.classList.remove('play');},1150)}
// idle → 打盹 (night: sooner)
var olIdleT=null,olAsleep=false;
function olWake(){if(olAsleep){olAsleep=false;var d=document.querySelector('#guide-av .dg');if(d){d.classList.remove('sleep');ollieAct(d,'nod');}}
  clearTimeout(olIdleT);var h=new Date().getHours(),night=h>=23||h<6;olIdleT=setTimeout(olSleep,night?20000:60000);}
function olSleep(){var d=document.querySelector('#guide-av .dg');if(!d||document.body.classList.contains('fb-on'))return;olAsleep=true;d.classList.remove('talk','shake','nod','happy','tilt','look','lookR');d.classList.add('sleep');
  var h=new Date().getHours();if((h>=23||h<6)&&!olNightSaid){olNightSaid=true;guideSay('normal','好晚了，奥莉困了……早点休息吧！','It\u0027s so late, Ollie is sleepy… Go to bed early!',6000);d.classList.add('sleep');}}
var olNightSaid=false;
['pointerdown','keydown','scroll'].forEach(function(ev){window.addEventListener(ev,olWake,{passive:true});});
function olEmpty(cn,en){guideSay('normal',cn,en,5000);var d=document.querySelector('#guide-av .dg');if(d){setTimeout(function(){d.classList.add('sleep');olAsleep=true;},2100);}}
function guideSay(mood,cn,en,ms){
  olAsleep=false;var _gd=document.querySelector("#guide-av .dg");if(_gd)_gd.classList.remove("sleep");olGuideScarf();
  ollie(mood==="happy"?"happy":mood==="oops"?"shake":mood==="think"?"tilt":"talk");
  if(mood==='happy')setTimeout(confettiFromGuide,80);
  var g=document.getElementById('guide');if(!g)return;
  g.setAttribute('data-mood',mood||'normal');
  g.classList.remove('bounce');void g.offsetWidth;g.classList.add('bounce');
  var t=document.getElementById('guide-text');
  t.textContent=cn;t.setAttribute('data-en',en);addEnToggles(t.parentNode);scheduleWrap();
  var av=document.getElementById('guide-av');if(av&&FX_OK){av.classList.remove('g-jump','g-shake');void av.offsetWidth;if(mood==='happy')av.classList.add('g-jump');else if(mood==='oops')av.classList.add('g-shake');}
  var b=document.getElementById('guide-bubble');b.hidden=false;
  document.getElementById('guide-av').setAttribute('aria-expanded','true');
  clearTimeout(guideTimer);
  if(ms)guideTimer=setTimeout(guideHide,ms);
}
function guideHide(){
  clearTimeout(guideTimer);
  var gb=document.getElementById('guide-bubble');gb.hidden=true;gb.classList.remove('ol-tap');
  document.getElementById('guide-av').setAttribute('aria-expanded','false');
}

// ── Boxed tips are spoken by Ollie: they appear on their own, one after another; the learner can skip. ──
var OL_TIP_SEL='.ins,.login-note,.reply-tip,.rich-tip,.lock-note';
var OL_TIP_KEEP='#stage-insight,#dm-round-insight,#dm-final-insight,#comment-insight,#r-insight';
var olTipQ=[],olTipT=null,olTipCur=null,olTipDone=(function(){try{return JSON.parse(localStorage.getItem('navcsm-oltips')||'{}');}catch(e){return {};}})();
function olTipText(box){var c=box.cloneNode(true),lnEn=c.querySelector('.ln-en'),en0=lnEn?lnEn.textContent.trim():'';if(lnEn)lnEn.remove();c.querySelectorAll('.en-tog,.en-txt,.en-x,.en-auto,.dim-en,.en-ins,svg').forEach(function(x){x.remove();});
  var lb=c.querySelector('.inslbl'),t='';if(lb){t=lb.textContent.trim().replace(/\s+[A-Za-z].*$/,'')+'：';lb.remove();}
  t+=c.textContent.replace(/\s+/g,' ').trim();var en=en0||box.getAttribute('data-en')||'';box.querySelectorAll('[data-en]').forEach(function(x){if(!en)en=x.getAttribute('data-en');});
  return {cn:t,en:en};}
function olTipKey(t){var h=0;for(var i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))|0;return 'k'+h;}
function olTipScan(){var sc=document.querySelector('.screen.on');if(!sc)return;var found=[];
  sc.querySelectorAll(OL_TIP_SEL).forEach(function(b){if(b.classList.contains('ol-tip-hide')||b.closest('.ol-tip-hide'))return;if(b.querySelector(OL_TIP_KEEP)||b.querySelector('.inslbl')&&/真实评论/.test(b.querySelector('.inslbl').textContent))return;
    if(!b.offsetParent)return;var tt=olTipText(b);if(!tt.cn||tt.cn.length<4)return;b.classList.add('ol-tip-hide');b._olt=tt;
    var k=olTipKey(tt.cn);if(!olTipDone[k])found.push({k:k,cn:tt.cn,en:tt.en});});
  if(found.length){olTipQ=olTipQ.concat(found);olDot(true);if(!olTipCur&&!olTipPend){var bb=document.getElementById('guide-bubble'),busy=bb&&!bb.hidden;olTipPend=setTimeout(function(){olTipPend=null;if(!olTipCur)olTipNext(true);},busy?5000:700);}}}
var olTipPend=null;
function olTipNext(auto){clearTimeout(olTipT);var b=document.getElementById('guide-bubble');
  if(!olTipQ.length){olTipCur=null;olDot(false);if(b)b.classList.remove('ol-q');return;}
  var t=olTipQ.shift();if(!olTipQ.length)olDot(false);
  if(auto){olTipCur=null;olTipDone[t.k]=1;try{localStorage.setItem('navcsm-oltips',JSON.stringify(olTipDone));}catch(e){}   // first tip pops alone and fades; the rest wait for a tap
    if(b)b.classList.remove('ol-q');guideSay('normal',t.cn,t.en,Math.max(6000,2500+t.cn.length*160));return;}olTipCur=t;olTipDone[t.k]=1;try{localStorage.setItem('navcsm-oltips',JSON.stringify(olTipDone));}catch(e){}
  guideSay('normal',t.cn,t.en);if(b)b.classList.add('ol-q');var c=document.getElementById('ol-count');if(c)c.textContent=olTipQ.length?'还有 '+olTipQ.length+' 条':'';
  olTipT=setTimeout(function(){if(olTipQ.length)olTipNext();else{olTipCur=null;if(b)b.classList.remove('ol-q');guideTimer=setTimeout(guideHide,4000);}},Math.max(4500,1800+t.cn.length*160));}
function olTipSkip(){clearTimeout(olTipT);clearTimeout(olTipPend);olTipPend=null;olTipQ=[];olTipCur=null;var b=document.getElementById('guide-bubble');if(b)b.classList.remove('ol-q');guideHide();}
// tapping Ollie replays the tips of this page
function olTipsHere(){var sc=document.querySelector('.screen.on');if(!sc)return [];var out=[];sc.querySelectorAll('.ol-tip-hide').forEach(function(b){if(b._olt&&(b.offsetParent!==null||b.parentElement&&b.parentElement.offsetParent!==null))out.push({k:olTipKey(b._olt.cn),cn:b._olt.cn,en:b._olt.en});});return out;}
var olTipScanT=null;function olTipScanSoon(){clearTimeout(olTipScanT);olTipScanT=setTimeout(olTipScan,250);}
function olDot(on){var a=document.getElementById('guide-av');if(a)a.classList.toggle('ol-has',!!on);}
function guideToggle(){
  var gb=document.getElementById('guide-bubble');if(!gb.hidden){olTipSkip();return;}
  gb.classList.add('ol-tap');   // opened by a tap: also offer the chat button
  if(GUIDE_TIPS[guideCur]&&!guideSeen[guideCur]){guideSeen[guideCur]=true;try{localStorage.setItem('navcsm-guide',JSON.stringify(guideSeen));}catch(e){}olDot(false);
    guideSay('normal',GUIDE_TIPS[guideCur][0],GUIDE_TIPS[guideCur][1]);return;}
  var here=olTipsHere();if(here.length){olTipQ=here;olTipNext();return;}
  var tip=GUIDE_TIPS[guideCur]||['需要提示时随时问我。我会按当前页面帮你；也可以看看屏幕上的按钮继续。','Tap me whenever you need a hint. I\u0027ll help with the current screen; you can also follow the buttons you see.'];
  guideSay('think',tip[0],tip[1]);
}
function guideScreen(id){
  guideCur=id;olTipQ=[];clearTimeout(olTipT);clearTimeout(olTipPend);olTipPend=null;olTipCur=null;setTimeout(olTipScan,900);
  document.getElementById('guide').setAttribute('data-mood','normal');
  var intro=false;if(id==='s-home'){try{intro=localStorage.getItem('navcsm-ollie-intro')!=='2';if(intro)localStorage.setItem('navcsm-ollie-intro','2');}catch(e){intro=!guideSeen[id];}}
  olDot(false);
  if((guideSeen[id]&&!intro)||!GUIDE_TIPS[id]){guideHide();return;}
  guideHide();olDot(true);   // page tips never pop up by themselves (the first-visit tour already says hello): a dot on Ollie, the tip opens when tapped
}
document.getElementById('guide-bubble').addEventListener('click',function(){clearTimeout(guideTimer);});


// ── COURSES: in-depth videos 2 and 3 reuse the Lesson 1–2 screens with their own data ──
var COURSE=1,CUR=null,KP='',MAIN_SP='铁蛋',COURSE_T=['我的新形象有没有很惊艳','铁蛋儿 Tyler'],C1=null,PATH_FULL=null;
var CF=['ccPick','ccNote','cardRound','rdPage','rdDone','visit','gamesDone','scriptSeen','cardsDone','cardKnown','stageVer','qPick','qIdx','qDraft','pg','stageMatch','modePicks','modeVer','qScore','qResults','quizDone','videoSeen','watchStep','stageCorrect','l1Done'];
var CF_DEF={qIdx:0,qScore:0,qDraft:[],qResults:[],quizDone:false,stageCorrect:null,l1Done:false};
var STG_COL={'打招呼':['#F1ECE8','#776151','#5E4D41'],'动机':['#E5EEE2','#436139','#364D2E'],'挑战设定':['#F8ECE1','#8B5221','#6E411A'],'准备':['#F7F0EA','#B0512C','#924324'],'挑战过程':['#E8F0F1','#395C61','#304E53'],'结果':['#F6EEE8','#81535E','#6B454E'],'预告':['#EEEAF3','#5E4F7A','#4A3E61'],'结尾':['#EAF1EE','#3E6B5A','#30554A']};
var NUMS='①②③④⑤⑥⑦⑧';
function courseInit(){
  PATH_FULL=PATH.slice();
  C1={SCRIPT:SCRIPT,L1_WORDS:L1_WORDS,L1_PATS:L1_PATS,RD_PAGES:RD_PAGES,RD_AV:RD_AV,RD_SPE:RD_SPE,stageData:stageData,stageColors:stageColors,Qs:Qs,MODEQ:MODEQ,VIDEO_URL:VIDEO_URL,
    html:{xhs:document.getElementById('xhs-q').textContent,wq:document.getElementById('watch-q').innerHTML,card:document.getElementById('watch-card3').innerHTML,intro:document.getElementById('stage-intro').innerHTML,
      sst:document.getElementById('ss-title').innerHTML,ssl:document.getElementById('ss-list').innerHTML,ssw:document.getElementById('ss-whole').innerHTML,ssc:document.getElementById('ss-core').innerHTML,ssce:document.getElementById('ss-core').getAttribute('data-en')}};
  var n=S.course||1;if(n!==1&&COURSES[n]){COURSE=n;applyCourseData(n);}else{S.course=1;}
  var requested=Number(new URLSearchParams(location.search).get('course'));
  if([1,2,3].includes(requested)&&COURSE!==requested)switchCourse(requested);
}
function courseQs(c){return c.qs.map(function(q){return {tag:q.tag,cn:q.cn,en:q.en,opts:q.opts.map(function(o,i){var r={cn:'ABCD'.charAt(i)+'. '+o[0],en:o[1]};if(o[2])r.correct=true;return r;}),fb:{ok:q.ok,no:q.no,en_ok:q.en_ok,en_no:q.en_no}};});}
function applyCourseData(n){
  var e=function(x){return document.getElementById(x);};
  if(n===1){var o=C1;SCRIPT=o.SCRIPT;L1_WORDS=o.L1_WORDS;L1_PATS=o.L1_PATS;RD_PAGES=o.RD_PAGES;RD_AV=o.RD_AV;RD_SPE=o.RD_SPE;stageData=o.stageData;stageColors=o.stageColors;Qs=o.Qs;MODEQ=o.MODEQ;VIDEO_URL=o.VIDEO_URL;
    KP='';MAIN_SP='铁蛋';CUR=null;COURSE_T=['我的新形象有没有很惊艳','铁蛋儿 Tyler'];PATH=coursePath(1);UNIT_MODE=false;
    e('xhs-q').textContent=o.html.xhs;e('watch-q').innerHTML=o.html.wq;e('watch-card3').innerHTML=o.html.card;e('stage-intro').innerHTML=o.html.intro;
    e('ss-title').innerHTML=o.html.sst;e('ss-list').innerHTML=o.html.ssl;e('ss-whole').innerHTML=o.html.ssw;e('ss-core').innerHTML=o.html.ssc;e('ss-core').setAttribute('data-en',o.html.ssce);e('ss-spoken').hidden=false;}
  else{var c=COURSES[n];CUR=c;SCRIPT=c.script;L1_WORDS=c.words;L1_PATS=c.pats;RD_PAGES=c.pages;RD_AV=c.av;RD_SPE=c.spe;MAIN_SP=c.mainSp;VIDEO_URL=c.url;KP='c'+n;COURSE_T=[c.title,c.creator];
    stageData=c.stages.map(function(x){var y=Object.assign({},x);if(x.rep)y.tag='可重复<span class="en-x"> can repeat</span>';return y;});
    stageColors=c.stages.map(function(x,i){var k=STG_COL[x.label]||STG_COL['动机'];return {bg:k[0],border:k[1],text:k[2],stroke:k[1],num:NUMS.charAt(i)};});
    Qs=courseQs(c);MODEQ=c.modeq;PATH=coursePath(n);UNIT_MODE=false;
    e('xhs-q').textContent=c.xhsq;
    e('watch-q').innerHTML=c.watchQ.map(function(q){return '<li data-en="'+escAttr(q[1])+'">'+esc(q[0])+'</li>';}).join('');
    var cols=['#436139','#8B5221','#B0512C','#395C61','#81535E'];
    e('watch-card3').innerHTML='<div class="sec-title">'+esc(c.card[0])+'</div><div class="sec-sub">'+esc(c.card[1])+' <span style="font-size:11px;color:#987C67;font-weight:400">· '+esc(c.card[2])+'</span></div><div class="video-summary"><div style="color:#776151;font-size:12px;margin-bottom:10px;text-transform:uppercase;letter-spacing:.5px">视频简介（如无法访问链接）<span style="margin-left:4px;font-size:11px;opacity:.6">Video summary</span></div>'
      +c.summary.map(function(x,i){return '<div'+(i?' style="margin-top:8px"':'')+'><span style="color:'+cols[i%5]+';font-weight:500">'+esc(x[0])+'：</span> '+esc(x[1])+'<br><span class="en-auto" style="color:#776151;font-size:11px">'+esc(x[2])+'</span></div>';}).join('')+'</div>';
    var flow=c.stages.map(function(x,i){return '<span style="color:'+stageColors[i].border+';font-weight:600">'+NUMS.charAt(i)+' '+esc(x.label)+'</span>'+(x.rep?' ×N':'');}).join(' → ');
    var flowEn=c.stages.map(function(x,i){return NUMS.charAt(i)+' '+x.label_en+(x.rep?' ×N':'');}).join(' → ');
    e('stage-intro').innerHTML='<div class="sec-title" style="color:#395C61">'+esc(c.stageIntro[0])+'</div><div class="sec-sub" style="color:#395C61" data-en="'+escAttr('This video is divided into these stages: '+flowEn+'. ×N = can repeat')+'">这条视频分成这些阶段：<br>'+flow+'<br><span style="font-size:12px;opacity:.85">×N = 可以重复</span></div>';
    e('ss-title').innerHTML='你学会了这条视频的结构';
    e('ss-list').innerHTML=c.stages.map(function(x,i){var ex=c.sumEx[x.id]||['',''];return '<div class="sum-st" style="background:'+stageColors[i].bg+'"><b style="color:'+stageColors[i].border+'">'+NUMS.charAt(i)+' '+esc(x.label)+'</b> <span class="sum-en">'+esc(x.label_en)+'</span>'+(x.rep?' <span class="match-tag">可重复<span class="en-x"> can repeat</span></span>':'')+'<div class="sum-ex" data-en="'+escAttr(ex[1])+'">'+esc(ex[0])+'</div></div>';}).join('');
    e('ss-whole').innerHTML='<div class="inslbl">整条视频 The whole video</div><div class="instxt" data-en="'+escAttr(c.whole[1])+'">'+c.whole[0]+'</div>';
    e('ss-core').innerHTML='每条挑战视频都有三步：<b>挑战什么</b>、<b>怎么试</b>、<b>结果怎样</b>。其他阶段可以有，也可以没有，位置也可以变。';
    e('ss-core').setAttribute('data-en','Every challenge video has three steps: what the challenge is, how they try it, and how it turns out. Other stages are optional, and their position can change.');
    e('ss-spoken').hidden=true;}
  var vb=e('video-link-btn');if(vb)vb.href=VIDEO_URL;var ql=e('quiz-video-link');if(ql)ql.href=VIDEO_URL;
  rdPicked={};matchState={};
}
function switchCourse(n){if(n===COURSE||(n!==1&&!COURSES[n]))return;
  S.cv=S.cv||{};var o={};CF.forEach(function(k){o[k]=S[k];});S.cv[COURSE]=o;
  var t=S.cv[n]||{};CF.forEach(function(k){S[k]=Object.prototype.hasOwnProperty.call(t,k)?t[k]:(CF_DEF.hasOwnProperty(k)?JSON.parse(JSON.stringify(CF_DEF[k])):undefined);});
  COURSE=n;S.course=n;applyCourseData(n);S.l1Done=l1Complete();save();}

var WATCH_SENTENCES = [
 {
  "n": 1,
  "zh": "大家好！",
  "en": "Hi, everyone!",
  "simple": "你们好！",
  "key": [
   [
    "大家",
    "dàjiā",
    "everyone"
   ]
  ],
  "chunks": [
   [
    "大家",
    "everyone"
   ],
   [
    "好！",
    "hello!"
   ]
  ],
  "tip": "Put the people you’re greeting before 好. A creator can greet the whole audience with 大家好, even when filming alone."
 },
 {
  "n": 2,
  "zh": "我是在中国待了17年的老内铁蛋。",
  "en": "I’m Tiedan, practically a local after 17 years in China.",
  "simple": "我叫铁蛋。我在中国住了17年，已经很像本地人了。",
  "key": [
   [
    "待",
    "dāi",
    "to stay or live somewhere"
   ],
   [
    "老内",
    "lǎonèi",
    "an “insider,” a playful name for himself"
   ]
  ],
  "chunks": [
   [
    "我是",
    "I’m"
   ],
   [
    "在中国待了17年的",
    "who’s lived in China for 17 years"
   ],
   [
    "老内铁蛋。",
    "Tiedan, the “insider.”"
   ]
  ],
  "tip": "Listen past 的 to find out who he’s describing. He swaps 外 (outside) in 老外 for 内 (inside) to joke that he fits right in."
 },
 {
  "n": 4,
  "zh": "你们留言都说我中文太溜了，说话跟本地大爷大妈似的。",
  "en": "You all say in the comments that my Chinese is so fluent, I sound just like the older folks around here.",
  "simple": "你们都说我中文说得很好，听起来像当地的叔叔阿姨。",
  "key": [
   [
    "留言",
    "liúyán",
    "to leave a comment"
   ],
   [
    "溜",
    "liù",
    "fluent and smooth, very informal"
   ],
   [
    "大爷大妈",
    "dàye dàmā",
    "older men and women in the neighborhood"
   ]
  ],
  "chunks": [
   [
    "你们留言都说",
    "you all say in the comments"
   ],
   [
    "我中文太溜了，",
    "my Chinese is so fluent"
   ],
   [
    "说话跟本地大爷大妈似的。",
    "I talk just like the local older folks."
   ]
  ],
  "tip": "太…了 makes a compliment sound enthusiastic. In 跟…似的, put the person you sound like between 跟 and 似的."
 },
 {
  "n": 6,
  "zh": "你今年多大了？",
  "en": "How old are you?",
  "simple": "你现在多大？",
  "key": [
   [
    "今年",
    "jīnnián",
    "this year"
   ],
   [
    "多大",
    "duō dà",
    "how old"
   ]
  ],
  "chunks": [
   [
    "你今年",
    "you, this year"
   ],
   [
    "多大了？",
    "how old are you?"
   ]
  ],
  "tip": "今年 places the question in the present. Tyler is acting out the way his viewers say the neighborhood elders make small talk."
 },
 {
  "n": 7,
  "zh": "有老婆吗？",
  "en": "Do you have a wife?",
  "simple": "你结婚了吗？",
  "key": [
   [
    "老婆",
    "lǎopo",
    "wife, in casual speech"
   ],
   [
    "吗",
    "ma",
    "marks a yes-or-no question"
   ]
  ],
  "chunks": [
   [
    "有老婆",
    "have a wife"
   ],
   [
    "吗？",
    "do you?"
   ]
  ],
  "tip": "The listener supplies the missing 你. With a stranger, jumping straight to a question about marriage can sound quite nosy."
 },
 {
  "n": 8,
  "zh": "你一个月赚多少钱儿？",
  "en": "How much do you make a month?",
  "simple": "你每个月能拿到多少钱？",
  "key": [
   [
    "一个月",
    "yí ge yuè",
    "per month"
   ],
   [
    "赚",
    "zhuàn",
    "to earn"
   ],
   [
    "多少钱儿",
    "duōshao qiánr",
    "how much money"
   ]
  ],
  "chunks": [
   [
    "你一个月",
    "each month, you"
   ],
   [
    "赚",
    "earn"
   ],
   [
    "多少钱儿？",
    "how much?"
   ]
  ],
  "tip": "一个月 sets the time period before 赚. The final 儿 blends into 钱, giving the question a distinctly conversational sound."
 },
 {
  "n": 9,
  "zh": "不看我这一头黄毛，根本听不出来我是个老外。",
  "en": "If you couldn’t see my blond hair, you’d never guess from my voice that I’m a foreigner.",
  "simple": "如果你只听我说话，看不到我的头发，你就不知道我是外国人。",
  "key": [
   [
    "一头黄毛",
    "yì tóu huángmáo",
    "a whole head of blond hair, said jokingly"
   ],
   [
    "听不出来",
    "tīng bu chūlái",
    "can’t tell by listening"
   ],
   [
    "老外",
    "lǎowài",
    "foreigner, an informal term"
   ]
  ],
  "chunks": [
   [
    "不看我这一头黄毛，",
    "if you can’t see my blond hair,"
   ],
   [
    "根本听不出来",
    "you can’t tell at all from my voice"
   ],
   [
    "我是个老外。",
    "that I’m a foreigner."
   ]
  ],
  "tip": "The opening phrase gives a condition without saying 如果. Listen for 根本 before 听不出来 to hear how strongly he makes the claim."
 },
 {
  "n": 11,
  "zh": "行，今天我就把这黄毛整黑。",
  "en": "All right, I’m dyeing this blond hair black today.",
  "simple": "好，我今天就把头发染成黑色。",
  "key": [
   [
    "行",
    "xíng",
    "all right, sure"
   ],
   [
    "就",
    "jiù",
    "right then, with a sense of determination"
   ],
   [
    "整黑",
    "zhěng hēi",
    "to make it black, here by dyeing it"
   ]
  ],
  "chunks": [
   [
    "行，",
    "all right,"
   ],
   [
    "今天我就",
    "today I’ll go ahead and"
   ],
   [
    "把这黄毛",
    "take this blond hair"
   ],
   [
    "整黑。",
    "and turn it black."
   ]
  ],
  "tip": "把 puts the thing that changes before the action. The final 黑 tells you how Tyler wants his hair to turn out."
 },
 {
  "n": 12,
  "zh": "看看你们到底骗没骗我。",
  "en": "Let’s see if you were pulling my leg.",
  "simple": "我想知道你们说的是不是真的。",
  "key": [
   [
    "看看",
    "kànkan",
    "let’s see"
   ],
   [
    "到底",
    "dàodǐ",
    "really, after all"
   ],
   [
    "骗",
    "piàn",
    "to fool someone"
   ]
  ],
  "chunks": [
   [
    "看看",
    "let’s see"
   ],
   [
    "你们到底",
    "whether you really"
   ],
   [
    "骗没骗我。",
    "fooled me or not."
   ]
  ],
  "tip": "骗没骗 asks whether something already happened. The playful 看看 turns his viewers’ comments into a challenge he can test."
 },
 {
  "n": 13,
  "zh": "小助手上线。",
  "en": "My trusty assistant is here!",
  "simple": "帮我的人来了。",
  "key": [
   [
    "小助手",
    "xiǎo zhùshǒu",
    "little helper, an affectionate nickname"
   ],
   [
    "上线",
    "shàngxiàn",
    "to come online, here to make an entrance"
   ]
  ],
  "chunks": [
   [
    "小助手",
    "my helper"
   ],
   [
    "上线。",
    "is on the scene."
   ]
  ],
  "tip": "Tyler borrows 上线 from the world of apps and games. Saying it as his wife appears makes her entrance sound like an announcement."
 },
 {
  "n": 14,
  "zh": "来啦！",
  "en": "Here I am!",
  "simple": "我来了！",
  "key": [
   [
    "来",
    "lái",
    "to come"
   ],
   [
    "啦",
    "la",
    "a lively ending that draws attention"
   ]
  ],
  "chunks": [
   [
    "来",
    "here I come"
   ],
   [
    "啦！",
    "a bright, excited finish"
   ]
  ],
  "tip": "His wife answers the introduction with just two syllables. Try stretching the final 啦 slightly to sound eager."
 },
 {
  "n": 15,
  "zh": "准备好了吗？",
  "en": "Ready?",
  "simple": "你准备好了吗？",
  "key": [
   [
    "准备",
    "zhǔnbèi",
    "to prepare"
   ],
   [
    "好",
    "hǎo",
    "ready, finished"
   ]
  ],
  "chunks": [
   [
    "准备好",
    "get ready"
   ],
   [
    "了吗？",
    "are you ready now?"
   ]
  ],
  "tip": "好 after 准备 means the preparation is complete. 了吗 asks whether Tyler has reached that point yet."
 },
 {
  "n": 16,
  "zh": "我等了十七年这事。",
  "en": "I’ve waited seventeen years for this.",
  "simple": "这件事，我等了十七年。",
  "key": [
   [
    "等",
    "děng",
    "to wait for"
   ],
   [
    "这事",
    "zhè shì",
    "this whole thing, short for 这件事"
   ]
  ],
  "chunks": [
   [
    "我等了",
    "I’ve waited"
   ],
   [
    "十七年",
    "seventeen years"
   ],
   [
    "这事。",
    "for this."
   ]
  ],
  "tip": "Tyler says how long he’s waited before adding 这事 as an afterthought. In a more careful sentence, you could put 这件事 first."
 },
 {
  "n": 17,
  "zh": "你等了十七年，我等这一刻也等好久了！",
  "en": "You’ve waited seventeen years, and I’ve been waiting for this moment for ages too!",
  "simple": "你等了十七年，我也等了很久！",
  "key": [
   [
    "这一刻",
    "zhè yí kè",
    "this moment"
   ],
   [
    "也",
    "yě",
    "too, also"
   ],
   [
    "好久",
    "hǎojiǔ",
    "a very long time"
   ]
  ],
  "chunks": [
   [
    "你等了十七年，",
    "you’ve waited seventeen years,"
   ],
   [
    "我等这一刻",
    "I’ve been waiting for this moment"
   ],
   [
    "也等好久了！",
    "for ages too!"
   ]
  ],
  "tip": "She echoes his words, then adds her own experience with 也. The first 等 introduces what she’s waiting for and the second tells us how long."
 },
 {
  "n": 19,
  "zh": "真凉。",
  "en": "That’s cold!",
  "simple": "好冷啊！",
  "key": [
   [
    "真",
    "zhēn",
    "really, so"
   ],
   [
    "凉",
    "liáng",
    "cool or cold to the touch"
   ]
  ],
  "chunks": [
   [
    "真",
    "so"
   ],
   [
    "凉。",
    "cold!"
   ]
  ],
  "tip": "真 before an adjective gives an immediate reaction. The image of his wife applying the dye supplies what feels cold."
 },
 {
  "n": 20,
  "zh": "扎头皮。",
  "en": "My scalp’s stinging!",
  "simple": "我的头皮有点疼，像被针扎了一样。",
  "key": [
   [
    "扎",
    "zhā",
    "to prick or sting"
   ],
   [
    "头皮",
    "tóupí",
    "scalp"
   ]
  ],
  "chunks": [
   [
    "扎",
    "it stings"
   ],
   [
    "头皮。",
    "my scalp."
   ]
  ],
  "tip": "扎 names the sensation, and 头皮 tells you where he feels it. The speaker can leave out 我的 when the body part clearly belongs to him."
 },
 {
  "n": 21,
  "zh": "真凉。",
  "en": "It’s so cold!",
  "simple": "真的好冷！",
  "key": [
   [
    "真凉",
    "zhēn liáng",
    "so cold!"
   ]
  ],
  "chunks": [
   [
    "真凉。",
    "It’s so cold!"
   ]
  ],
  "tip": "He repeats 真凉 after saying that his scalp stings. Repeating the whole reaction lets viewers hear that he’s still feeling it."
 },
 {
  "n": 22,
  "zh": "挺帅的。",
  "en": "Looking pretty good!",
  "simple": "我觉得这样很好看。",
  "key": [
   [
    "挺",
    "tǐng",
    "pretty, quite"
   ],
   [
    "帅",
    "shuài",
    "handsome, good-looking"
   ]
  ],
  "chunks": [
   [
    "挺",
    "pretty"
   ],
   [
    "帅的。",
    "handsome."
   ]
  ],
  "tip": "挺…的 gives a casual opinion. Tyler turns to the camera and smiles, so we can tell he’s admiring his own new look."
 },
 {
  "n": 23,
  "zh": "不一样了哈。",
  "en": "I look different now, huh?",
  "simple": "现在和以前不一样了，对吧？",
  "key": [
   [
    "不一样",
    "bù yíyàng",
    "different"
   ],
   [
    "哈",
    "ha",
    "a friendly invitation to agree"
   ]
  ],
  "chunks": [
   [
    "不一样了",
    "it looks different now"
   ],
   [
    "哈。",
    "huh?"
   ]
  ],
  "tip": "了 marks a change from before. 哈 at the end invites viewers to notice the difference with him."
 },
 {
  "n": 24,
  "zh": "是不是还是黑色比较有立体感？",
  "en": "Don’t you think black makes your features stand out more?",
  "simple": "你看，黑色是不是让你的五官更明显？",
  "key": [
   [
    "还是",
    "háishi",
    "after all, on balance"
   ],
   [
    "比较",
    "bǐjiào",
    "more, relatively"
   ],
   [
    "立体感",
    "lìtǐgǎn",
    "depth or definition in how something looks"
   ]
  ],
  "chunks": [
   [
    "是不是",
    "don’t you think"
   ],
   [
    "还是黑色",
    "black, after all,"
   ],
   [
    "比较有立体感？",
    "gives more definition?"
   ]
  ],
  "tip": "Keep listening after the pause at 是不是. It frames the whole opinion as a question, and 还是 signals which color she favors."
 },
 {
  "n": 26,
  "zh": "是的。",
  "en": "It does.",
  "simple": "对。",
  "key": [
   [
    "是的",
    "shì de",
    "yes, that’s right"
   ]
  ],
  "chunks": [
   [
    "是的。",
    "Yes, it does."
   ]
  ],
  "tip": "His 是 answers the 是不是 at the start of her question. He can agree without repeating her whole opinion about the color."
 },
 {
  "n": 27,
  "zh": "辛苦了，老婆。",
  "en": "Thanks for all that work, honey.",
  "simple": "老婆，谢谢你帮我。",
  "key": [
   [
    "辛苦了",
    "xīnkǔ le",
    "thanks for your hard work"
   ],
   [
    "老婆",
    "lǎopo",
    "honey, when addressing one’s wife"
   ]
  ],
  "chunks": [
   [
    "辛苦了，",
    "thanks for the effort,"
   ],
   [
    "老婆。",
    "honey."
   ]
  ],
  "tip": "辛苦了 acknowledges the effort someone has put in. Here 老婆 comes at the end because Tyler is speaking directly to his wife."
 },
 {
  "n": 28,
  "zh": "好认真工作。",
  "en": "You’re taking this job so seriously!",
  "simple": "你做得真认真！",
  "key": [
   [
    "好",
    "hǎo",
    "so, very"
   ],
   [
    "认真",
    "rènzhēn",
    "careful and thorough"
   ],
   [
    "工作",
    "gōngzuò",
    "to work"
   ]
  ],
  "chunks": [
   [
    "好",
    "so"
   ],
   [
    "认真工作。",
    "focused on the job."
   ]
  ],
  "tip": "好 intensifies 认真 here. Calling the makeover 工作 sets up his wife’s joke about getting paid."
 },
 {
  "n": 29,
  "zh": "给钱吗？",
  "en": "Am I getting paid?",
  "simple": "你要给我钱吗？",
  "key": [
   [
    "给钱",
    "gěi qián",
    "to pay someone"
   ]
  ],
  "chunks": [
   [
    "给钱",
    "pay me"
   ],
   [
    "吗？",
    "will you?"
   ]
  ],
  "tip": "She leaves out both 你 and 我 because they know who would pay whom. The short question makes her comeback quick and funny."
 },
 {
  "n": 30,
  "zh": "我的钱都在你那。",
  "en": "You’ve already got all my money.",
  "simple": "我所有的钱都在你那里。",
  "key": [
   [
    "都",
    "dōu",
    "all of it"
   ],
   [
    "你那",
    "nǐ nà",
    "with you, short for 你那里"
   ]
  ],
  "chunks": [
   [
    "我的钱",
    "my money"
   ],
   [
    "都",
    "all of it"
   ],
   [
    "在你那。",
    "is with you."
   ]
  ],
  "tip": "He puts 我的钱 first, then uses 都 to include every bit of it. That’s his joking excuse for having nothing left to pay her with."
 },
 {
  "n": 31,
  "zh": "你也有点零花。",
  "en": "You’ve got a little spending money too.",
  "simple": "你自己也有一点零花钱。",
  "key": [
   [
    "有点",
    "yǒu diǎn",
    "to have a little of something"
   ],
   [
    "零花",
    "línghuā",
    "spending money, short for 零花钱"
   ]
  ],
  "chunks": [
   [
    "你也",
    "you too"
   ],
   [
    "有点零花。",
    "have a little spending money."
   ]
  ],
  "tip": "Here 有 is the verb “have,” and 点 tells us how much. By pointing out his pocket money, she gently challenges his claim that she has it all."
 },
 {
  "n": 32,
  "zh": "你看，文化上也是妻管严呐！",
  "en": "See? I fit right in culturally, too. My wife calls the shots!",
  "simple": "你看，我也得听老婆的！",
  "key": [
   [
    "你看",
    "nǐ kàn",
    "see? A way to get the audience’s attention"
   ],
   [
    "文化上",
    "wénhuà shàng",
    "in terms of culture"
   ],
   [
    "妻管严",
    "qī guǎn yán",
    "a joking label for a husband whose wife calls the shots"
   ]
  ],
  "chunks": [
   [
    "你看，",
    "see?"
   ],
   [
    "文化上也是",
    "culturally, I’m one of you too"
   ],
   [
    "妻管严呐！",
    "my wife calls the shots!"
   ]
  ],
  "tip": "Tyler turns to the camera and pauses for the punchline. 妻管严 sounds like 气管炎 (bronchitis), so he’s poking fun at himself with a pun."
 },
 {
  "n": 35,
  "zh": "挺好的。",
  "en": "Looks pretty good.",
  "simple": "我觉得这样很好。",
  "key": [
   [
    "挺",
    "tǐng",
    "pretty, quite"
   ],
   [
    "挺好的",
    "tǐng hǎo de",
    "looks good to me"
   ]
  ],
  "chunks": [
   [
    "挺",
    "pretty"
   ],
   [
    "好的。",
    "good"
   ]
  ],
  "tip": "挺 + adjective + 的 gives a relaxed assessment. Tyler sounds ready to call the makeover a success."
 },
 {
  "n": 36,
  "zh": "还没完事儿呢。",
  "en": "We’re not done yet.",
  "simple": "还有事情没做完。",
  "key": [
   [
    "还没",
    "hái méi",
    "haven’t yet"
   ],
   [
    "完事儿",
    "wánshìr",
    "to be done"
   ]
  ],
  "chunks": [
   [
    "还没",
    "haven’t yet"
   ],
   [
    "完事儿",
    "finished"
   ],
   [
    "呢。",
    "a reminder that there’s more to come"
   ]
  ],
  "tip": "还没…呢 pushes back gently when someone thinks an activity is over. Listen for the r sound at the end of 完事儿."
 },
 {
  "n": 37,
  "zh": "啊？",
  "en": "Huh?",
  "simple": "还没完吗？",
  "key": [
   [
    "啊",
    "á",
    "huh? what?"
   ]
  ],
  "chunks": [
   [
    "啊？",
    "a surprised request for more information"
   ]
  ],
  "tip": "A rising 啊？ turns a single sound into a question. Tyler’s wife has just told him there’s more to do."
 },
 {
  "n": 38,
  "zh": "隐形眼镜。",
  "en": "Contacts.",
  "simple": "还要戴隐形眼镜。",
  "key": [
   [
    "隐形眼镜",
    "yǐnxíng yǎnjìng",
    "contact lenses"
   ],
   [
    "隐形",
    "yǐnxíng",
    "invisible, hidden from view"
   ]
  ],
  "chunks": [
   [
    "隐形",
    "invisible"
   ],
   [
    "眼镜。",
    "glasses"
   ]
  ],
  "tip": "The noun alone answers the implied question “What’s left?” You can supply 还要戴, meaning “still need to put on.”"
 },
 {
  "n": 39,
  "zh": "办事办全套。",
  "en": "If we’re doing this, we’re going all out.",
  "simple": "要做就全做完。",
  "key": [
   [
    "办事",
    "bànshì",
    "to get something done"
   ],
   [
    "全套",
    "quántào",
    "the whole set, the full treatment"
   ]
  ],
  "chunks": [
   [
    "办事",
    "when you do something"
   ],
   [
    "办全套。",
    "go all the way"
   ]
  ],
  "tip": "The first 办 introduces the task. Repeating 办 lets her add how far she’ll take it. The makeover has to include the eyes, too."
 },
 {
  "n": 40,
  "zh": "往前看，别跑。",
  "en": "Look straight ahead. Don’t pull away.",
  "simple": "看前面，别躲开。",
  "key": [
   [
    "往前",
    "wǎng qián",
    "straight ahead"
   ],
   [
    "别跑",
    "bié pǎo",
    "don’t pull away"
   ]
  ],
  "chunks": [
   [
    "往前看，",
    "look straight ahead"
   ],
   [
    "别跑。",
    "don’t pull away"
   ]
  ],
  "tip": "往 + direction goes before the action 看. The next instruction uses 别 + verb to tell Tyler what to stop doing as the lens approaches."
 },
 {
  "n": 41,
  "zh": "眼皮咬合力堪比鳄鱼",
  "en": "His eyelids have the bite force of a crocodile!",
  "simple": "他闭眼的力气跟鳄鱼咬东西的力气一样大！",
  "key": [
   [
    "眼皮",
    "yǎnpí",
    "eyelids"
   ],
   [
    "咬合力",
    "yǎohélì",
    "bite force"
   ],
   [
    "堪比",
    "kānbǐ",
    "to rival, be on a par with"
   ]
  ],
  "chunks": [
   [
    "眼皮咬合力",
    "the “bite force” of his eyelids"
   ],
   [
    "堪比",
    "rivals"
   ],
   [
    "鳄鱼",
    "a crocodile’s"
   ]
  ],
  "tip": "This joke appears on screen. The caption gives eyelids a quality we measure in jaws, then uses the formal-sounding 堪比 to make the comparison sound scientific."
 },
 {
  "n": 42,
  "zh": "你别使劲闭。",
  "en": "Don’t squeeze your eyes shut so hard.",
  "simple": "眼睛别闭得那么紧。",
  "key": [
   [
    "使劲",
    "shǐjìn",
    "with force, hard"
   ],
   [
    "闭",
    "bì",
    "to close or shut"
   ]
  ],
  "chunks": [
   [
    "你别",
    "don’t"
   ],
   [
    "使劲",
    "so forcefully"
   ],
   [
    "闭。",
    "close your eyes"
   ]
  ],
  "tip": "使劲 comes right before 闭 to show how much effort Tyler is using. The camera makes it clear what he’s closing, so 眼睛 can drop out."
 },
 {
  "n": 43,
  "zh": "我越给你扒，你越……",
  "en": "The more I try to pull your eyelids open, the more you…",
  "simple": "我越帮你把眼睛睁开，你越……",
  "key": [
   [
    "扒",
    "bā",
    "to pull apart or pry open"
   ],
   [
    "越",
    "yuè",
    "the more, in a paired comparison"
   ]
  ],
  "chunks": [
   [
    "我越给你扒，",
    "the more I pull your eyelids open"
   ],
   [
    "你越……",
    "the more you…"
   ]
  ],
  "tip": "越…越… links two changes. She trails off after the second 越. Watch his eyes and try finishing her thought with 使劲闭, “squeeze them shut.”"
 },
 {
  "n": 44,
  "zh": "睁睁睁，往下看。",
  "en": "Open, open, open! Look down.",
  "simple": "把眼睛睁开，往下看。",
  "key": [
   [
    "睁",
    "zhēng",
    "to open your eyes"
   ],
   [
    "往下看",
    "wǎng xià kàn",
    "look down"
   ]
  ],
  "chunks": [
   [
    "睁睁睁，",
    "open your eyes, quick!"
   ],
   [
    "往下看。",
    "look down"
   ]
  ],
  "tip": "The three quick repetitions make the instruction urgent. Compare 往下看 with the earlier 往前看. Changing the direction word changes where Tyler should look."
 },
 {
  "n": 45,
  "zh": "天哪。",
  "en": "Oh my gosh.",
  "simple": "天啊！",
  "key": [
   [
    "天哪",
    "tiān na",
    "oh my gosh!"
   ]
  ],
  "chunks": [
   [
    "天哪。",
    "an exclamation of dismay"
   ]
  ],
  "tip": "Tyler reacts in English as the image turns into a comic. In this Chinese rendering, 哪 is pronounced na. The whole phrase conveys his alarm."
 },
 {
  "n": 46,
  "zh": "这不可能。",
  "en": "That’s impossible.",
  "simple": "这事我做不到。",
  "key": [
   [
    "这",
    "zhè",
    "this, here the attempt to put in a lens"
   ],
   [
    "不可能",
    "bù kěnéng",
    "impossible"
   ]
  ],
  "chunks": [
   [
    "这",
    "doing this"
   ],
   [
    "不可能。",
    "is impossible"
   ]
  ],
  "tip": "The Chinese subtitle lets 这 stand for the entire task. 可能 already means “possible,” so adding 不 gives a complete negative judgment."
 },
 {
  "n": 47,
  "zh": "觉得你这把要成功了。",
  "en": "I think you’re going to get it this time.",
  "simple": "我觉得你这次快成功了。",
  "key": [
   [
    "这把",
    "zhè bǎ",
    "this try, this round"
   ],
   [
    "成功",
    "chénggōng",
    "to succeed"
   ]
  ],
  "chunks": [
   [
    "觉得",
    "I think"
   ],
   [
    "你这把",
    "you, on this try"
   ],
   [
    "要成功了。",
    "are about to succeed"
   ]
  ],
  "tip": "The speaker leaves out 我 before 觉得. 要…了 points to a change she expects any second as Tyler tries again."
 },
 {
  "n": 48,
  "zh": "别闭，别闭！",
  "en": "Don’t close your eyes! Keep them open!",
  "simple": "眼睛要一直睁着！",
  "key": [
   [
    "别闭",
    "bié bì",
    "don’t close your eyes"
   ]
  ],
  "chunks": [
   [
    "别闭，",
    "don’t close them"
   ],
   [
    "别闭！",
    "keep them open!"
   ]
  ],
  "tip": "Repeating the short warning helps her time it to the instant the lens goes in. 眼睛 is still understood."
 },
 {
  "n": 49,
  "zh": "wow good job！",
  "en": "Wow, good job!",
  "simple": "哇，干得好！",
  "key": [
   [
    "wow",
    "",
    "哇 (wā) expresses surprise."
   ],
   [
    "good job",
    "",
    "干得好 (gàn de hǎo) praises someone’s effort."
   ]
  ],
  "chunks": [
   [
    "wow ",
    "an immediate reaction"
   ],
   [
    "good job！",
    "praise for Tyler"
   ]
  ],
  "tip": "His wife switches to English to celebrate. To echo the same rhythm in Chinese, react first with 哇 and follow with 干得好！"
 },
 {
  "n": 50,
  "zh": "咱看看两只眼睛的区别。",
  "en": "Let’s see how the two eyes look different.",
  "simple": "我们来看看，两只眼睛有什么不一样。",
  "key": [
   [
    "咱",
    "zán",
    "we, including the listener"
   ],
   [
    "看看",
    "kànkan",
    "take a quick look"
   ],
   [
    "区别",
    "qūbié",
    "difference"
   ]
  ],
  "chunks": [
   [
    "咱看看",
    "let’s take a look at"
   ],
   [
    "两只眼睛的",
    "between the two eyes"
   ],
   [
    "区别。",
    "the difference"
   ]
  ],
  "tip": "咱 includes the people being addressed, and 看看 makes the invitation casual. The close-up lets viewers make the comparison themselves."
 },
 {
  "n": 51,
  "zh": "哇～",
  "en": "Wow!",
  "simple": "哇，变化真大！",
  "key": [
   [
    "哇",
    "wā",
    "wow!"
   ]
  ],
  "chunks": [
   [
    "哇～",
    "a drawn-out reaction"
   ]
  ],
  "tip": "The wavy mark invites you to stretch the vowel. The close-up of the two eyes supplies the reason for the reaction."
 },
 {
  "n": 52,
  "zh": "好！我们走！",
  "en": "Okay! Let’s go!",
  "simple": "好了，出发吧！",
  "key": [
   [
    "好",
    "hǎo",
    "okay, all right"
   ],
   [
    "我们走",
    "wǒmen zǒu",
    "let’s go"
   ]
  ],
  "chunks": [
   [
    "好！",
    "all right!"
   ],
   [
    "我们走！",
    "let’s go!"
   ]
  ],
  "tip": "In the Chinese version, 好 signals a shift from getting ready to heading outside. 我们走！ works as a suggestion to leave together."
 },
 {
  "n": 53,
  "zh": "孩子们来了。",
  "en": "Here come the kids.",
  "simple": "孩子们到这儿了。",
  "key": [
   [
    "孩子们",
    "háizimen",
    "the kids"
   ],
   [
    "来了",
    "lái le",
    "are here, have arrived"
   ]
  ],
  "chunks": [
   [
    "孩子们",
    "the kids"
   ],
   [
    "来了。",
    "are here now"
   ]
  ],
  "tip": "来 describes movement toward the speaker. The final 了 announces a new situation. The first people who can test his disguise are here."
 },
 {
  "n": 54,
  "zh": "这小小小姑娘真好看呐！",
  "en": "What a pretty little girl!",
  "simple": "这个小女孩真漂亮！",
  "key": [
   [
    "小姑娘",
    "xiǎo gūniang",
    "little girl"
   ],
   [
    "真",
    "zhēn",
    "really, so"
   ],
   [
    "好看",
    "hǎokàn",
    "pretty, good-looking"
   ]
  ],
  "chunks": [
   [
    "这小小小姑娘",
    "this little girl"
   ],
   [
    "真好看呐！",
    "is so pretty!"
   ]
  ],
  "tip": "Tyler plays with the sound of 小 by repeating it. 真 + adjective turns the observation into an enthusiastic compliment, and 呐 adds warmth."
 },
 {
  "n": 55,
  "zh": "谁？",
  "en": "Who?",
  "simple": "是谁呀？",
  "key": [
   [
    "谁",
    "shéi",
    "who?"
   ]
  ],
  "chunks": [
   [
    "谁？",
    "a prompt to identify someone"
   ]
  ],
  "tip": "The mother gives her daughter a chance to name the person who just spoke. Her next question fills in the rest."
 },
 {
  "n": 56,
  "zh": "谁说你俩好看？",
  "en": "Who said you two were cute?",
  "simple": "谁说你们两个长得好看？",
  "key": [
   [
    "你俩",
    "nǐ liǎ",
    "you two"
   ],
   [
    "好看",
    "hǎokàn",
    "cute, good-looking here"
   ]
  ],
  "chunks": [
   [
    "谁说",
    "who said"
   ],
   [
    "你俩",
    "you two"
   ],
   [
    "好看？",
    "look cute?"
   ]
  ],
  "tip": "谁 fills the subject position before 说. The words after 说 give the compliment. 俩 already means “two people,” so 你俩 needs no 个."
 },
 {
  "n": 57,
  "zh": "爸爸！",
  "en": "Daddy!",
  "simple": "是爸爸！",
  "key": [
   [
    "爸爸",
    "bàba",
    "Dad, Daddy"
   ]
  ],
  "chunks": [
   [
    "爸爸！",
    "the answer to 谁？"
   ]
  ],
  "tip": "A name or family term can answer 谁 on its own. The daughter’s immediate answer tells viewers that she recognizes him."
 },
 {
  "n": 58,
  "zh": "你谁啊你？",
  "en": "Who are you?!",
  "simple": "你是谁呀？",
  "key": [
   [
    "谁",
    "shéi",
    "who"
   ],
   [
    "你谁啊你",
    "nǐ shéi a nǐ",
    "who are you?! A very informal reaction"
   ]
  ],
  "chunks": [
   [
    "你谁啊",
    "who are you?"
   ],
   [
    "你？",
    "an emphatic echo of “you”"
   ]
  ],
  "tip": "The son drops 是 and repeats 你 at the end, heightening the surprise. With a stranger, the same wording could sound like a challenge."
 },
 {
  "n": 59,
  "zh": "你怎么知道是我？",
  "en": "How did you know it was me?",
  "simple": "你怎么认出我来的？",
  "key": [
   [
    "怎么",
    "zěnme",
    "how, by what clue"
   ],
   [
    "知道",
    "zhīdào",
    "to know"
   ]
  ],
  "chunks": [
   [
    "你怎么知道",
    "how did you know"
   ],
   [
    "是我？",
    "it was me?"
   ]
  ],
  "tip": "The Chinese subtitle puts 怎么 before 知道 to ask how the child figured it out. 是我 gives the discovery, with the person in disguise understood."
 },
 {
  "n": 60,
  "zh": "现在不像中国人吗？",
  "en": "Don’t I look Chinese now?",
  "simple": "我现在看起来不像中国人吗？",
  "key": [
   [
    "现在",
    "xiànzài",
    "now, after the makeover"
   ],
   [
    "不像",
    "bú xiàng",
    "don’t look like"
   ]
  ],
  "chunks": [
   [
    "现在",
    "now"
   ],
   [
    "不像中国人",
    "don’t look Chinese"
   ],
   [
    "吗？",
    "a request for confirmation"
   ]
  ],
  "tip": "The subtitle leaves out 我 because Tyler is asking about his own appearance. The negative question suggests he expected a different reaction."
 },
 {
  "n": 61,
  "zh": "不像。",
  "en": "No, you don’t.",
  "simple": "你看起来不像中国人。",
  "key": [
   [
    "不像",
    "bú xiàng",
    "don’t resemble"
   ]
  ],
  "chunks": [
   [
    "不像。",
    "you don’t look like one"
   ]
  ],
  "tip": "The Chinese answer repeats the negative verb from the question. 不像 makes the son’s judgment clear even after a negatively phrased question."
 },
 {
  "n": 62,
  "zh": "更像美国人。",
  "en": "You look more like an American.",
  "simple": "我觉得你看起来更像美国人。",
  "key": [
   [
    "更",
    "gèng",
    "more, to a greater degree"
   ],
   [
    "像",
    "xiàng",
    "to look like"
   ]
  ],
  "chunks": [
   [
    "更像",
    "look more like"
   ],
   [
    "美国人。",
    "an American"
   ]
  ],
  "tip": "In the Chinese version, 更 goes before 像. The previous question supplies the comparison, so the subtitle can leave out both 你 and the other possibility."
 },
 {
  "n": 63,
  "zh": "你喜欢这个头发，还是原来的？",
  "en": "Do you like my hair this way or the way it was before?",
  "simple": "你喜欢我现在的头发，还是以前的头发？",
  "key": [
   [
    "还是",
    "háishi",
    "or, when asking someone to choose"
   ],
   [
    "原来的",
    "yuánlái de",
    "the previous one"
   ]
  ],
  "chunks": [
   [
    "你喜欢",
    "Do you like"
   ],
   [
    "这个头发，",
    "my hair this way"
   ],
   [
    "还是",
    "or"
   ],
   [
    "原来的？",
    "the way it was before?"
   ]
  ],
  "tip": "Use 还是 to offer two choices in a question. The Chinese subtitle leaves out the second 头发 because 原来的 already points back to it."
 },
 {
  "n": 64,
  "zh": "原来的。",
  "en": "The way it was before.",
  "simple": "我喜欢你以前的头发。",
  "key": [
   [
    "原来",
    "yuánlái",
    "originally, before"
   ],
   [
    "的",
    "de",
    "stands in for the noun with the words before it"
   ]
  ],
  "chunks": [
   [
    "原来",
    "the previous"
   ],
   [
    "的。",
    "one."
   ]
  ],
  "tip": "The son picks one of the two choices. In Chinese, 原来的 alone gives a complete answer here, just as 红的 can mean “the red one.”"
 },
 {
  "n": 65,
  "zh": "原来的头发更好。好吧，哈哈哈。",
  "en": "My hair looked better before. Okay, ha ha!",
  "simple": "以前的头发更好看。好吧。",
  "key": [
   [
    "更好",
    "gèng hǎo",
    "better"
   ],
   [
    "好吧",
    "hǎo ba",
    "okay, then"
   ]
  ],
  "chunks": [
   [
    "原来的头发",
    "My old hairstyle"
   ],
   [
    "更好。",
    "was better."
   ],
   [
    "好吧，",
    "Okay, then."
   ],
   [
    "哈哈哈。",
    "Ha ha!"
   ]
  ],
  "tip": "The first 好 describes the hairstyle. In 好吧, the same word accepts the verdict, and 吧 makes it sound a little reluctant or playful."
 },
 {
  "n": 66,
  "zh": "你能把它洗掉吗？",
  "en": "Can you wash it out?",
  "simple": "你能把头发上的黑色洗掉吗？",
  "key": [
   [
    "把",
    "bǎ",
    "introduces the thing being changed"
   ],
   [
    "洗掉",
    "xǐ diào",
    "wash out or wash off"
   ]
  ],
  "chunks": [
   [
    "你能",
    "Can you"
   ],
   [
    "把它",
    "take it, the hair dye,"
   ],
   [
    "洗掉吗？",
    "and wash it out?"
   ]
  ],
  "tip": "把 puts the dye before the action. 洗 names the action and 掉 tells you the desired result, that the color comes out."
 },
 {
  "n": 67,
  "zh": "好，我会洗掉的。",
  "en": "Okay, I’ll wash it out.",
  "simple": "好，我会把黑色洗掉。",
  "key": [
   [
    "会",
    "huì",
    "will, in a promise"
   ],
   [
    "洗掉",
    "xǐ diào",
    "wash out"
   ]
  ],
  "chunks": [
   [
    "好，",
    "Okay,"
   ],
   [
    "我会",
    "I’ll"
   ],
   [
    "洗掉的。",
    "wash it out, I promise."
   ]
  ],
  "tip": "我会……的 is a reassuring way to promise something. You can use the same pattern in 我会回来的, “I’ll be back.”"
 },
 {
  "n": 68,
  "zh": "你看起来像个傻乎乎的美国人。",
  "en": "You look like a goofy American.",
  "simple": "你看上去像个有点傻的美国人。",
  "key": [
   [
    "看起来",
    "kàn qǐlái",
    "look or seem"
   ],
   [
    "像个",
    "xiàng ge",
    "resemble a"
   ],
   [
    "傻乎乎",
    "shǎhūhū",
    "goofy or silly"
   ]
  ],
  "chunks": [
   [
    "你看起来",
    "You look"
   ],
   [
    "像个",
    "like a"
   ],
   [
    "傻乎乎的",
    "goofy"
   ],
   [
    "美国人。",
    "American."
   ]
  ],
  "tip": "像个 is a conversational version of 像一个. The son can tease his dad this way, but 傻乎乎 could easily offend someone you barely know."
 },
 {
  "n": 69,
  "zh": "爸爸！爸爸！",
  "en": "Daddy! Daddy!",
  "simple": "爸爸，听我说！",
  "key": [
   [
    "爸爸",
    "bàba",
    "Dad, Daddy"
   ]
  ],
  "chunks": [
   [
    "爸爸！",
    "Daddy!"
   ],
   [
    "爸爸！",
    "Daddy!"
   ]
  ],
  "tip": "The daughter repeats the same call while her brother is talking. Repeating a name is one way to get a turn in a busy conversation."
 },
 {
  "n": 70,
  "zh": "我本来在后面没看到脸，还寻思什么……有什么别的外国人。",
  "en": "At first I was behind you and couldn’t see your face. I thought there was some other foreigner here.",
  "simple": "一开始我在你后面，没看见你的脸。我以为是另一个外国人。",
  "key": [
   [
    "本来",
    "běnlái",
    "at first, originally"
   ],
   [
    "寻思",
    "xúnsi",
    "think or wonder, in casual speech"
   ],
   [
    "别的",
    "bié de",
    "other"
   ]
  ],
  "chunks": [
   [
    "我本来在后面",
    "At first I was behind you"
   ],
   [
    "没看到脸，",
    "and couldn’t see your face."
   ],
   [
    "还寻思什么……",
    "I was thinking, uh…"
   ],
   [
    "有什么别的外国人。",
    "there was some other foreigner here."
   ]
  ],
  "tip": "The son starts a thought, hesitates and tries again. The first 什么 fills the pause. Follow the whole thought to hear how the blocked view led to his guess."
 },
 {
  "n": 73,
  "zh": "大婶，那个8路车站在哪，你知道吗？",
  "en": "Excuse me, ma’am, do you know where the stop for the No. 8 bus is?",
  "simple": "大婶，你知道8路公交车站在哪里吗？",
  "key": [
   [
    "大婶",
    "dàshěn",
    "a familiar form of address for an older woman"
   ],
   [
    "8路车",
    "bā lù chē",
    "the No. 8 bus"
   ],
   [
    "在哪",
    "zài nǎ",
    "where something is"
   ]
  ],
  "chunks": [
   [
    "大婶，",
    "Ma’am,"
   ],
   [
    "那个8路车站在哪，",
    "where’s the stop for the No. 8 bus,"
   ],
   [
    "你知道吗？",
    "do you know?"
   ]
  ],
  "tip": "Tyler asks the real question first and adds 你知道吗 at the end. Calling his mother-in-law 大婶 helps him play the part of a stranger asking for directions."
 },
 {
  "n": 74,
  "zh": "哈哈哈哈哈……",
  "en": "Ha ha ha…",
  "simple": "她笑了起来。",
  "key": [
   [
    "哈哈",
    "hāhā",
    "the sound of laughter"
   ]
  ],
  "chunks": [
   [
    "哈哈哈哈哈……",
    "She bursts out laughing."
   ]
  ],
  "tip": "Listen for where the laugh comes in. You’d expect directions here, so the unexpected laughter is a clue that she may have recognized him."
 },
 {
  "n": 75,
  "zh": "这附近有没有买菜的？",
  "en": "Is there somewhere nearby to buy groceries?",
  "simple": "这附近有可以买菜的地方吗？",
  "key": [
   [
    "附近",
    "fùjìn",
    "nearby"
   ],
   [
    "有没有",
    "yǒu méiyǒu",
    "is there or are there"
   ],
   [
    "买菜",
    "mǎi cài",
    "shop for groceries"
   ]
  ],
  "chunks": [
   [
    "这附近",
    "Around here,"
   ],
   [
    "有没有",
    "is there"
   ],
   [
    "买菜的？",
    "a place to buy groceries?"
   ]
  ],
  "tip": "买菜的 leaves 地方 understood. The setting helps you recover the missing word, since Tyler is asking someone for directions."
 },
 {
  "n": 76,
  "zh": "在哪买菜？",
  "en": "Where can I buy groceries?",
  "simple": "我可以去哪里买菜？",
  "key": [
   [
    "在哪",
    "zài nǎ",
    "where"
   ],
   [
    "买菜",
    "mǎi cài",
    "shop for groceries"
   ]
  ],
  "chunks": [
   [
    "在哪",
    "Where"
   ],
   [
    "买菜？",
    "can I buy groceries?"
   ]
  ],
  "tip": "He switches from 有没有 to 在哪. The first question could get a yes or no, but this one asks for a location."
 },
 {
  "n": 77,
  "zh": "告诉我，我想买点菜。",
  "en": "Tell me. I’d like to buy some groceries.",
  "simple": "我想买菜，请告诉我去哪儿买。",
  "key": [
   [
    "告诉",
    "gàosu",
    "tell"
   ],
   [
    "想",
    "xiǎng",
    "would like to"
   ],
   [
    "点",
    "diǎn",
    "some, a little"
   ]
  ],
  "chunks": [
   [
    "告诉我，",
    "Tell me."
   ],
   [
    "我想",
    "I’d like to"
   ],
   [
    "买点菜。",
    "buy some groceries."
   ]
  ],
  "tip": "The first 我 receives the information. The second 我 starts the explanation. With a stranger, 可以告诉我吗 would make the request gentler."
 },
 {
  "n": 79,
  "zh": "我不认识你。",
  "en": "I don’t know you.",
  "simple": "我不知道你是谁。",
  "key": [
   [
    "认识",
    "rènshi",
    "know a person or recognize someone"
   ]
  ],
  "chunks": [
   [
    "我",
    "I"
   ],
   [
    "不认识",
    "don’t know"
   ],
   [
    "你。",
    "you."
   ]
  ],
  "tip": "Compare her words with the laugh you just heard. Saying 我不认识你 can be a way to play along with his act."
 },
 {
  "n": 80,
  "zh": "哈哈哈哈哈。我在老远觉着是。",
  "en": "Ha ha! I thought it was you from way back there.",
  "simple": "我离你还很远的时候，就觉得那是你。",
  "key": [
   [
    "老远",
    "lǎoyuǎn",
    "a long way off"
   ],
   [
    "觉着",
    "juézhe",
    "feel or think"
   ]
  ],
  "chunks": [
   [
    "哈哈哈哈哈。",
    "Ha ha!"
   ],
   [
    "我在老远",
    "From way back there, I"
   ],
   [
    "觉着是。",
    "thought it was you."
   ]
  ],
  "tip": "老 intensifies 远 here. She stops at 是 because everyone can supply 你 from the conversation."
 },
 {
  "n": 81,
  "zh": "这么越往这走，越感觉像。",
  "en": "The closer I got, the more I thought it looked like you.",
  "simple": "我走得越近，就越觉得那个人像你。",
  "key": [
   [
    "往这走",
    "wǎng zhè zǒu",
    "walk this way"
   ],
   [
    "感觉",
    "gǎnjué",
    "feel or sense"
   ],
   [
    "像",
    "xiàng",
    "look like"
   ]
  ],
  "chunks": [
   [
    "这么",
    "As I came along,"
   ],
   [
    "越往这走，",
    "the closer I got,"
   ],
   [
    "越感觉像。",
    "the more it looked like you."
   ]
  ],
  "tip": "Listen for the two instances of 越. The first tracks how close she gets, and the second tracks how strongly she recognizes him."
 },
 {
  "n": 82,
  "zh": "我看俺妈这样……",
  "en": "I saw my mom doing this…",
  "simple": "我看到我妈妈做了这个动作……",
  "key": [
   [
    "俺妈",
    "ǎn mā",
    "my mom, in regional speech"
   ],
   [
    "这样",
    "zhèyàng",
    "like this"
   ]
  ],
  "chunks": [
   [
    "我看",
    "I saw"
   ],
   [
    "俺妈",
    "my mom"
   ],
   [
    "这样……",
    "doing this…"
   ]
  ],
  "tip": "Watch Tyler’s wife lean forward as she says 这样. Her body shows the action, so she can leave the rest of the sentence unfinished."
 },
 {
  "n": 83,
  "zh": "更像中国人了？",
  "en": "Do I look more Chinese now?",
  "simple": "我现在比以前更像中国人吗？",
  "key": [
   [
    "更",
    "gèng",
    "more than before"
   ],
   [
    "像",
    "xiàng",
    "look like"
   ],
   [
    "了",
    "le",
    "signals a change here"
   ]
  ],
  "chunks": [
   [
    "更像",
    "Do I look more like"
   ],
   [
    "中国人",
    "a Chinese person"
   ],
   [
    "了？",
    "now?"
   ]
  ],
  "tip": "更 invites a comparison with his earlier look. The final 了 points to the change after the makeover, and rising intonation turns it into a question."
 },
 {
  "n": 84,
  "zh": "戴眼镜挺像的。",
  "en": "With the glasses on, you do look quite Chinese.",
  "simple": "你戴上眼镜以后，看起来挺像中国人的。",
  "key": [
   [
    "戴眼镜",
    "dài yǎnjìng",
    "wear glasses"
   ],
   [
    "挺像的",
    "tǐng xiàng de",
    "look quite similar"
   ]
  ],
  "chunks": [
   [
    "戴眼镜",
    "With the glasses on,"
   ],
   [
    "挺像的。",
    "you really do."
   ]
  ],
  "tip": "戴眼镜 gives the condition for her answer. 挺……的 is a conversational way of giving an opinion, and Tyler’s question supplies who he looks like."
 },
 {
  "n": 85,
  "zh": "是不是？",
  "en": "Right?",
  "simple": "你也是这么觉得的，对吗？",
  "key": [
   [
    "是不是",
    "shì bu shì",
    "right? / don’t you agree?"
   ]
  ],
  "chunks": [
   [
    "是不是？",
    "Right?"
   ]
  ],
  "tip": "Tyler already has a positive answer. This short follow-up invites her to agree with him again."
 },
 {
  "n": 86,
  "zh": "这脸型就是太白了。",
  "en": "It’s just that your face is too pale.",
  "simple": "就是你的脸太白了。",
  "key": [
   [
    "脸型",
    "liǎnxíng",
    "face shape"
   ],
   [
    "就是",
    "jiùshì",
    "it’s just that"
   ],
   [
    "太白了",
    "tài bái le",
    "too pale"
   ]
  ],
  "chunks": [
   [
    "这脸型",
    "This face"
   ],
   [
    "就是",
    "is just"
   ],
   [
    "太白了。",
    "too pale."
   ]
  ],
  "tip": "The son says 脸型, literally “face shape,” then comments on skin tone. In your own description, use 脸 or 肤色 if you mean complexion."
 },
 {
  "n": 87,
  "zh": "对。",
  "en": "Right.",
  "simple": "是的，你说得对。",
  "key": [
   [
    "对",
    "duì",
    "right, exactly"
   ]
  ],
  "chunks": [
   [
    "对。",
    "Right."
   ]
  ],
  "tip": "A single 对 accepts the previous speaker’s point. Here Tyler lets his son’s comment stand before adding his own playful description."
 },
 {
  "n": 88,
  "zh": "俏白俏白的！",
  "en": "So fair and bright!",
  "simple": "我的脸特别白！",
  "key": [
   [
    "俏白",
    "qiàobái",
    "fair and bright, said playfully"
   ]
  ],
  "chunks": [
   [
    "俏白",
    "So fair"
   ],
   [
    "俏白的！",
    "and bright!"
   ]
  ],
  "tip": "Tyler repeats the whole two-syllable description for emphasis. The rhythm turns his son’s criticism into a playful comment about himself."
 },
 {
  "n": 89,
  "zh": "伪装失败",
  "en": "Disguise failed!",
  "simple": "大家还是认出了他。",
  "key": [
   [
    "伪装",
    "wěizhuāng",
    "disguise"
   ],
   [
    "失败",
    "shībài",
    "fail"
   ]
  ],
  "chunks": [
   [
    "伪装",
    "Disguise"
   ],
   [
    "失败",
    "failed!"
   ]
  ],
  "tip": "These four characters flash on screen like a game result. The first pair names the challenge, and the second pair delivers the punchline."
 }
];
// Video 1. Keys are literal spans in SCRIPT[].zh. The examples are new practice sentences.
var WATCH_CONTEXT = {
  '待': {
    py:'dāi', zh:'铁蛋说自己在中国生活了十七年。这里的“待”读 dāi。',
    en:'Tyler is saying how long he’s lived in China. Here 待 means “stay” and is pronounced dāi.',
    example:'你在大连待了多久？', translation:'How long did you stay in Dalian?'
  },
  '老内': {
    py:'lǎonèi', zh:'铁蛋把“老外”的“外”换成“内”，开玩笑说自己早就是自己人了。',
    en:'Tyler flips 外 (outside) in 老外 to 内 (inside). He’s joking that he’s practically a local.',
    example:'在这儿住了这么久，我都快成“老内”了。', translation:'I’ve lived here so long I’m practically a local.'
  },
  '溜': {
    py:'liù', zh:'网友夸铁蛋中文说得又自然又流利。“太溜了”是很口语的夸法。',
    en:'Viewers are impressed by how naturally Tyler speaks. 太溜了 is an informal compliment.',
    example:'你这几句大连话说得真溜！', translation:'Those lines in the Dalian dialect sounded so natural!'
  },
  '听不出来': {
    py:'tīng bu chūlái', zh:'光听他说话，没法判断他是外国人。“根本”让语气更强。',
    en:'You can’t tell from his voice that he’s a foreigner. 根本 adds “at all.”',
    example:'光听声音，我听不出来是你。', translation:'I couldn’t tell it was you just from your voice.'
  },
  '整黑': {
    py:'zhěng hēi', zh:'铁蛋要把头发染成黑色。“整”在这里是口语里的“弄”。',
    en:'Tyler plans to dye his hair black. 整 is a casual way to say “make” or “get something done.”',
    example:'我想把头发整黑，再剪短一点。', translation:'I want to dye my hair black and get it cut a little shorter.'
  },
  '上线': {
    py:'shàngxiàn', zh:'铁蛋说“小助手上线”，像在宣布帮手登场，准备开工。',
    en:'Literally “come online.” Here it’s a playful way to announce that his helper is on the scene.',
    example:'今天的小厨师上线啦！', translation:'Our little chef is on duty today!'
  },
  '这一刻': {
    py:'zhè yí kè', zh:'妻子也等着看他换发色。说“这一刻”，显得她特别期待。',
    en:'“This moment” makes the makeover sound like something his wife has been waiting for, too.',
    example:'终于能看结果了，我等这一刻好久了！', translation:'We finally get to see the result. I’ve been waiting so long for this!'
  },
  '扎头皮': {
    py:'zhā tóupí', zh:'铁蛋觉得头皮有点刺痛，像被小针扎了一样。',
    en:'Tyler feels a sharp, prickly sensation on his scalp during the makeover.',
    example:'这把梳子有点扎头皮。', translation:'This comb feels a little prickly on my scalp.'
  },
  '挺帅的': {
    py:'tǐng shuài de', zh:'铁蛋觉得新造型不错。“挺……的”听起来轻松、自然。',
    en:'“Pretty handsome.” The pattern 挺…的 makes this sound like a relaxed, conversational compliment.',
    example:'这个发型挺帅的，适合你！', translation:'That haircut looks really good on you!'
  },
  '立体感': {
    py:'lìtǐgǎn', zh:'妻子觉得黑色让轮廓看起来更明显、更有层次。',
    en:'His wife is talking about how the darker color gives his features more definition.',
    example:'眉毛画深一点，五官就更有立体感了。', translation:'Darker brows give your features more definition.'
  },
  '辛苦了': {
    py:'xīnkǔ le', zh:'铁蛋看到妻子忙了半天，用这句话感谢她的付出。',
    en:'Tyler thanks his wife by acknowledging the effort she put in. It’s a warm way to show appreciation.',
    example:'帮我拍了一下午，辛苦了！', translation:'Thanks for spending the whole afternoon filming for me!'
  },
  '妻管严': {
    py:'qīguǎnyán', zh:'铁蛋拿自己开玩笑，说家里的钱都归妻子管。这样说别人可能冒犯人。',
    en:'Tyler jokes that his wife calls the shots at home. Calling someone else this can sound insulting.',
    example:'他总拿自己开玩笑，说自己是“妻管严”。', translation:'He often jokes that his wife is the boss at home.'
  },
  '办事办全套': {
    py:'bàn shì bàn quántào', zh:'妻子觉得既然要变装，就要做全，染完头发还得换眼睛的颜色。',
    en:'“Let’s go all the way.” His wife wants to finish the makeover by adding colored contacts.',
    example:'咱们办事办全套，再配一顶帽子吧！', translation:'Let’s go all the way and add a hat to match!'
  },
  '堪比': {
    py:'kānbǐ', zh:'画面上的字把铁蛋紧闭的眼皮比作鳄鱼的嘴，故意夸张来逗人笑。',
    en:'“Rivals” or “is on par with.” The on-screen text jokingly compares his tightly shut eyelids to a crocodile’s jaws.',
    example:'这只小猫的叫声堪比闹钟。', translation:'This kitten’s meow could rival an alarm clock.'
  },
  '使劲': {
    py:'shǐjìn', zh:'妻子让铁蛋放松眼皮，别用那么大的力气把眼睛闭上。',
    en:'His wife is asking him to stop squeezing his eyes shut so tightly.',
    example:'轻轻按一下就行，不用使劲。', translation:'Just press gently. You don’t need to push hard.'
  },
  '这把': {
    py:'zhè bǎ', zh:'“这把”指这一次尝试。妻子觉得这次应该能戴上隐形眼镜了。',
    en:'“This try.” After several attempts, his wife thinks they’re about to get the contact lens in.',
    example:'再试一次，这把肯定能行！', translation:'Let’s try again. We’ll get it this time!'
  },
  '你俩': {
    py:'nǐ liǎ', zh:'妈妈同时问两个孩子。“你俩”就是“你们两个”。',
    en:'The mother is addressing both children. 你俩 is a conversational way to say “you two.”',
    example:'你俩是怎么认出爸爸的？', translation:'How did you two recognize Dad?'
  },
  '你谁啊你': {
    py:'nǐ shéi a nǐ', zh:'儿子把“你”又说了一遍，听起来很惊讶。对陌生人这样说可能显得不客气。',
    en:'Repeating 你 gives the son’s “Who are you?” extra surprise. It could sound confrontational with a stranger.',
    example:'你谁啊你？我差点没认出来！', translation:'Whoa, who are you? I almost didn’t recognize you!'
  },
  '原来的': {
    py:'yuánlái de', zh:'儿子更喜欢爸爸以前的发型。两个人都知道在说头发，所以省去了“头发”。',
    en:'The son prefers the old look. He can leave out “hair” because they both know what he means.',
    example:'新头像和原来的，你更喜欢哪个？', translation:'Which profile picture do you prefer, the new one or the old one?'
  },
  '洗掉': {
    py:'xǐ diào', zh:'儿子想知道能不能把黑色洗去。“掉”说明洗完以后颜色就没了。',
    en:'The son asks if the dye will wash out. 掉 emphasizes the result of washing it away.',
    example:'这个颜色能洗掉吗？', translation:'Will this color wash out?'
  },
  '寻思': {
    py:'xúnsi', zh:'儿子还没看见爸爸的脸，心里正猜那个人是谁。“寻思”是口语里的“想”。',
    en:'The son was wondering who he’d seen from behind. 寻思 is an informal way to say “think” or “wonder.”',
    example:'我正寻思呢，这声音怎么这么熟？', translation:'I was just wondering why that voice sounded so familiar.'
  },
  '大婶': {
    py:'dàshěn', zh:'铁蛋故意像陌生人一样称呼丈母娘，试探她能不能认出自己。',
    en:'Tyler addresses his mother-in-law as “ma’am,” as if they were strangers, to see if she recognizes him.',
    example:'他一开口叫“大婶”，丈母娘就笑了。', translation:'His mother-in-law started laughing as soon as he called her “ma’am.”'
  },
  '老远': {
    py:'lǎoyuǎn', zh:'丈母娘说自己隔着很远就觉得那个人像铁蛋了。这里“老”表示“很”。',
    en:'His mother-in-law suspected it was Tyler from a long way off. 老 intensifies 远.',
    example:'我隔着老远就看见你了。', translation:'I spotted you from way over there.'
  },
  '越往这走越感觉像': {
    py:'yuè wǎng zhè zǒu yuè gǎnjué xiàng', zh:'丈母娘走得越近，就越觉得眼前的人像铁蛋。“越……越……”把两个变化连起来。',
    en:'The closer she got, the more he looked like Tyler. 越…越… links two changes that happen together.',
    example:'这张照片我越看越觉得像你。', translation:'The more I look at this photo, the more I think it looks like you.'
  },
  '伪装失败': {
    py:'wěizhuāng shībài', zh:'家人认出了铁蛋。结尾用四个字给挑战下结论，像游戏里的结果提示。',
    en:'His family recognized him. The closing caption, “Disguise failed,” delivers the punchline like a game result.',
    example:'刚开口就被认出来了，伪装失败！', translation:'They recognized me the second I spoke. So much for my disguise!'
  }
};

// Video 1, in the same order as its 12 RD_PAGES sections.
var WATCH_PARTS = [
  ['铁蛋的开场', 'Tyler’s introduction',
    '铁蛋开玩笑说自己是“老内”。他在中国待了多久？',
    'Tyler jokingly calls himself an “insider.” How long has he lived in China?'],
  ['网友怎么说', 'What viewers say',
    '按网友的说法，只听声音、不看头发，会觉得铁蛋像谁？',
    'Who do viewers say Tyler sounds like if you can’t see his hair?'],
  ['发起挑战', 'The challenge',
    '铁蛋说“看看你们到底骗没骗我”。他打算怎么验证网友的话？',
    'Tyler wonders if his viewers are kidding him. How will he put their claim to the test?'],
  ['动手染发', 'Dyeing his hair',
    '铁蛋说了两次“真凉”。他还怎么形容头皮的感觉？',
    'Tyler says “That’s cold” twice. What else does he say about how his scalp feels?'],
  ['看看效果', 'The new look',
    '铁蛋说“挺帅的”。妻子觉得黑色让他的样子有什么变化？',
    'Tyler thinks he looks good. What difference does his wife think the darker color makes?'],
  ['夫妻拌嘴', 'A little banter',
    '妻子问“给钱吗？”铁蛋怎么用一句话把这个玩笑接下去？',
    'When his wife asks if she’ll get paid, how does Tyler keep the joke going?'],
  ['变装继续', 'One more change',
    '画面上的字把眼皮比作鳄鱼的嘴。铁蛋做了什么，让这个比喻好笑？',
    'The on-screen text compares Tyler’s eyelids to a crocodile’s jaws. What does he do that makes it funny?'],
  ['戴隐形眼镜', 'Putting in contacts',
    '妻子说“别闭别闭”时，她想让铁蛋怎么配合？',
    'When his wife says “Don’t close them,” what does she need Tyler to do?'],
  ['孩子们来了', 'The kids arrive',
    '女儿喊“爸爸”，儿子却说了什么？哪句话让你觉得他很惊讶？',
    'His daughter calls out “Dad!” What does his son say that sounds surprised?'],
  ['儿子的选择', 'His son’s choice',
    '儿子更喜欢哪种发色？他接着问了什么，让你更确定？',
    'Which hair color does his son prefer? What follow-up question gives you another clue?'],
  ['假装问路', 'Asking for directions',
    '铁蛋叫丈母娘“大婶”时，在假装什么人？',
    'Why does Tyler call his mother-in-law “ma’am”? Who is he pretending to be?'],
  ['挑战结果', 'The verdict',
    '丈母娘说“我不认识你”。她后面哪句话能解释结尾的“伪装失败”？',
    'His mother-in-law says, “I don’t know you.” What does she say next that explains the final caption, “Disguise failed”?']
];

var WATCH_DURATIONS={"f":[0.912,2.856,1.752,2.472,3.024,1.296,0.984,1.68,2.16,2.928,3.408,2.952,1.992,0.672,1.008,2.304,1.992,2.76,1.872,1.872,1.872,0.984,1.872,1.872,2.832,1.872,1.896,1.872,0.864,2.088,1.896,1.872,1.92,1.872,1.872,1.872,0.48,1.224,1.896,1.92,2.88,1.872,1.992,2.112,1.872,1.872,2.352,1.896,1.872,2.832,1.872,1.704,1.872,2.304,1.872,2.064,0.744,1.008,1.416,1.704,1.872,1.872,2.688,0.816,3.552,1.44,1.656,2.76,2.016,2.712,1.872,2.184,3.216,1.872,1.944,1.032,1.872,1.872,1.872,3.792,2.832,1.944,1.32,2.088,1.872,2.4,1.872,1.872,1.128],"m":[0.792,2.688,1.872,2.376,2.856,1.152,0.96,1.416,2.16,2.736,2.976,2.712,1.872,0.624,0.936,2.184,1.872,2.592,1.872,1.872,1.872,0.888,1.872,1.872,2.616,1.872,1.872,1.872,0.768,1.992,1.872,1.872,1.872,1.872,1.872,1.872,0.408,1.08,1.872,1.92,2.664,1.872,1.896,1.944,1.872,1.872,2.304,1.872,1.872,2.736,1.872,1.728,1.872,2.16,1.872,1.872,0.552,0.84,1.296,1.584,1.872,1.872,2.28,0.696,3.096,1.368,1.488,2.472,1.656,2.52,1.872,2.016,2.952,1.872,1.776,0.984,1.872,1.872,1.872,3.48,2.88,1.896,1.272,1.968,1.872,2.352,1.872,1.872,1.032]};

// Optional local SRT/WebVTT sidecar. Match by cue order, not by subtitle wording.
var WatchTimings = (function () {
  function invalid(i) {
    throw new Error('第 ' + (i + 1) + ' 句时间无效，请检查起止时间和顺序。 Invalid timing or order at cue ' + (i + 1) + '.');
  }
  function normalize(ranges, lines) {
    if (!ranges.length || ranges.length !== lines.length) {
      throw new Error('需要 ' + lines.length + ' 句字幕，已读到 ' + ranges.length + ' 句。 Expected ' + lines.length + ' cues, found ' + ranges.length + '.');
    }
    var out = [];
    ranges.forEach(function (pair, i) {
      if (!pair || !Number.isFinite(pair[0]) || !Number.isFinite(pair[1])) invalid(i);
      var a = Math.round(pair[0] * 1000), b = Math.round(pair[1] * 1000);
      if (pair[0] < 0 || !Number.isSafeInteger(a) || !Number.isSafeInteger(b) ||
          b <= a || (i && a <= out[i - 1][0])) invalid(i);
      if (i) out[i - 1][1] = Math.min(out[i - 1][1], a);
      out.push([a, b]);
    });
    return out;
  }
  function seconds(s, i) {
    var m = /^(?:(\d+):)?(\d{2}):(\d{2})(?:[.,](\d{1,3}))?$/.exec(s);
    if (!m || +m[2] >= 60 || +m[3] >= 60) invalid(i);
    return +(m[1] || 0) * 3600 + +m[2] * 60 + +m[3] + Number('0.' + (m[4] || '0'));
  }
  function parse(text, lines) {
    var ranges = [];
    String(text).replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').trim()
      .split(/\n(?:[ \t]*\n)+/).forEach(function (block) {
        block = block.trim();
        if (!block || /^(?:NOTE|STYLE|REGION)(?:\s|$)/.test(block)) return;
        var rows = block.split('\n');
        if (/^WEBVTT(?:\s|$)/.test(rows[0])) {
          if (block.indexOf('-->') === -1) return;
          rows.shift();
        }
        var i = ranges.length, pos = rows[0].indexOf('-->') === -1 ? 1 : 0;
        var times = /^\s*(\S+?)\s*-->\s*(\S+)(?:[ \t]+.*)?$/.exec(rows[pos] || '');
        if (!times || rows.slice(pos + 1).some(function (r) { return r.indexOf('-->') !== -1; })) invalid(i);
        ranges.push([seconds(times[1], i), seconds(times[2], i)]);
      });
    return normalize(ranges, lines).map(function (r) { return [r[0] / 1000, r[1] / 1000]; });
  }
  function stamp(ms) {
    function two(n) { return n < 10 ? '0' + n : String(n); }
    return two(Math.floor(ms / 3600000)) + ':' + two(Math.floor(ms / 60000) % 60) +
      ':' + two(Math.floor(ms / 1000) % 60) + '.' + ('00' + ms % 1000).slice(-3);
  }
  function clean(s) {
    return String(s || '').replace(/[\r\n]+/g, ' ').trim().replace(/&/g, '&amp;')
      .replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function vtt(ranges, lines) {
    return 'WEBVTT\n\n' + normalize(ranges, lines).map(function (r, i) {
      var line = lines[i], en = clean(line.en);
      return (line.n || i + 1) + '\n' + stamp(r[0]) + ' --> ' + stamp(r[1]) + '\n' +
        clean(line.zh) + (en ? '\n' + en : '');
    }).join('\n\n') + '\n';
  }
  return {parse: parse, vtt: vtt};
})();

// The six stages, raw cue IDs, and old bookmarks keep their original numbering.
// Learner-facing numbering counts complete utterances, including short replies.
var LISTEN_COURSES={"2":{"notes":[{"n":1,"zh":"挑战一个星期，只能嗦粉。","en":"My challenge for the week is to eat nothing but rice noodles.","simple":"这周我只能吃米粉。","key":[["嗦粉","suō fěn","to slurp rice noodles"],["只能","zhǐ néng","can only"]],"chunks":[["挑战一个星期，","a one-week challenge"],["只能嗦粉。","only rice noodles allowed"]],"tip":"只能 sets the rule. Listen for the stress on 嗦粉 to hear what he’ll be eating.","context":["开头直接说出挑战规则。","What would you put after 只能 in your own challenge?"]},{"n":2,"zh":"因为定居广西，就得嗦粉。","en":"Because I’ve settled in Guangxi, I have to slurp rice noodles.","simple":"我住在广西，当然得吃米粉。","key":[["定居","dìngjū","to settle somewhere"],["得","děi","have to"]],"chunks":[["因为定居广西，","since I’ve settled in Guangxi"],["就得嗦粉。","I have to slurp rice noodles"]],"tip":"Read 得 as děi before this action. 就得 makes a local habit sound like a requirement.","context":["他把爱吃粉说成在广西生活的条件。","Is he stating a real rule or joking about fitting in?"]},{"n":3,"zh":"哦，对了，包括那种粉。","en":"Oh, right, that kind counts too.","simple":"哦，还有那种粉也要吃。","key":[["对了","duì le","oh, by the way"],["包括","bāokuò","to include"]],"chunks":[["哦，对了，","oh, I almost forgot"],["包括那种粉。","that kind counts too"]],"tip":"对了 introduces an afterthought. 那种 points to a particular kind without naming it.","context":["画面里出现的螺蛳粉补上了他没说的名字。","Which dish does the video show when he says 那种?"]},{"n":4,"zh":"我还没有掌握嗦粉的精髓。","en":"I haven’t quite mastered the art of slurping noodles yet.","simple":"我还不太会嗦粉。","key":[["掌握","zhǎngwò","to master"],["精髓","jīngsuǐ","the essence or trick"]],"chunks":[["我还没有掌握","I haven’t mastered yet"],["嗦粉的精髓。","the secret to slurping noodles"]],"tip":"还没有 leaves room for improvement. The grand word 精髓 makes slurping sound like an art.","context":["他先让大家看表弟怎么吃，再拿自己作比较。","What does his cousin do that he wants to copy?"]},{"n":5,"zh":"我加油尝尝各种各样的粉。","en":"I’ll do my best to taste all kinds of noodles.","simple":"我要努力多试几种粉。","key":[["尝尝","chángchang","to give something a taste"],["各种各样","gè zhǒng gè yàng","all sorts of"]],"chunks":[["我加油","I’ll do my best"],["尝尝","try a taste of"],["各种各样的粉。","all sorts of noodles"]],"tip":"Repeating 尝 suggests trying a little. 加油 sounds like a quick pep talk to himself.","context":["几种粉的画面让人期待接下来的挑战。","Which kind would you like to try first?"]},{"n":6,"zh":"第一天，卷筒粉。","en":"Day one, rice noodle rolls.","simple":"第一天吃卷筒粉。","key":[["卷筒粉","juǎntǒngfěn","filled rice noodle rolls"]],"chunks":[["第一天，","day one"],["卷筒粉。","rice noodle rolls"]],"tip":"The day and dish alone make a spoken heading. You can supply 吃 between them.","context":["他指着招牌介绍第一道粉。","Which words on the sign match the dish he names?"]},{"n":7,"zh":"很有意思的特色粉。","en":"What an interesting local noodle dish!","simple":"这种当地的粉很特别。","key":[["有意思","yǒu yìsi","interesting"],["特色","tèsè","distinctive local style"]],"chunks":[["很有意思的","very interesting"],["特色粉。","a local noodle specialty"]],"tip":"Listen for 的 linking the description to the food. 特色粉 is the thing being described.","context":["他先说特别，暂时没评价好不好吃。","Does he tell you how it tastes yet?"]},{"n":8,"zh":"一天吃三顿可以吧？","en":"Eating it three meals a day is fine, right?","simple":"一天三餐都吃这个，行吗？","key":[["顿","dùn","counter for meals"],["可以吧","kěyǐ ba","that’s okay, right?"]],"chunks":[["一天吃三顿","eat it three times a day"],["可以吧？","that’s fine, right?"]],"tip":"吧 asks for agreement. Compare 可以吗, which leaves the answer more open.","context":["博主先试探摊主，看她是否同意。","What answer does he seem to expect?"]},{"n":9,"zh":"反正你不见腻，你就可以吃三顿的。","en":"As long as you don’t get sick of it, you can eat it three times a day.","simple":"只要没吃腻，一天就可以吃三次。","key":[["反正","fǎnzhèng","anyway"],["腻","nì","tired of a food"]],"chunks":[["反正","anyway"],["你不见腻，","if you don’t tire of it"],["你就可以吃三顿的。","you can have it for all three meals"]],"tip":"Here 不见腻 means 不觉得腻. Listen for 就 to hear what follows from that condition.","context":["摊主把选择交给他，看他自己会不会吃腻。","What condition does the stall owner add?"]},{"n":10,"zh":"早午晚饭都可以吃，粉店他都不会关门的。","en":"You can have it for breakfast, lunch and dinner. The noodle shops never close.","simple":"三顿饭都能吃到粉，粉店一直开着。","key":[["都","dōu","all"],["关门","guān mén","to close for business"]],"chunks":[["早午晚饭","breakfast, lunch and dinner"],["都可以吃，","it works for all three"],["粉店他都不会关门的。","the noodle shops never close"]],"tip":"The first 都 gathers the three meals together. 粉店 starts a new topic in the second half.","context":["他用夸张的说法强调什么时候都能吃到粉。","What makes three noodle meals a day sound possible?"]},{"n":11,"zh":"我要了一个玉米肉的，一个豆角肉的。","en":"I got one with corn and pork, and one with green beans and pork.","simple":"我点了两份，一份玉米肉，一份豆角肉。","key":[["要","yào","to order here"],["豆角","dòujiǎo","green beans"]],"chunks":[["我要了","I ordered"],["一个玉米肉的，","one with corn and pork"],["一个豆角肉的。","one with green beans and pork"]],"tip":"Each 的 stands in for a rice roll with that filling. The shared dish name can drop out.","context":["店里的人已经知道他点的是卷筒粉。","What food could you put back after each 的?"]},{"n":12,"zh":"这个东西算嗦吗？","en":"Does this count as slurping?","simple":"这样吃也叫嗦吗？","key":[["算","suàn","to count as"],["嗦","suō","to slurp"]],"chunks":[["这个东西","this thing"],["算嗦吗？","does it count as slurping?"]],"tip":"Use 算…吗 to ask whether something fits a category. The roll’s shape makes that a real question.","context":["他拿着很粗的卷筒粉，开始怀疑规则。","Would you count a bite of a rice roll as a slurp?"]},{"n":13,"zh":"第一天就挑战嗦那么粗的。","en":"On day one I’m already trying to slurp such thick ones.","simple":"第一天就要嗦这么粗的粉。","key":[["就","jiù","already"],["粗","cū","thick"]],"chunks":[["第一天就","on the very first day"],["挑战嗦","take on slurping"],["那么粗的。","one that thick"]],"tip":"就 after 第一天 signals that the hard part came surprisingly early. 的 stands for 粉.","context":["夸张的吃东西声把难度放大了。","How do the sound effects change the joke?"]},{"n":14,"zh":"我嗦了吗？","en":"Did I slurp it?","simple":"我刚才算嗦了吗？","key":[["嗦","suō","to slurp"]],"chunks":[["我嗦了","did I slurp it"],["吗？","yes or no?"]],"tip":"了 points back to the attempt we just saw. 吗 asks someone to judge it.","context":["博主请朋友当裁判。","If you were the judge, how would you answer?"]},{"n":15,"zh":"嗦粉失败。","en":"Slurping challenge failed.","simple":"你没嗦成功。","key":[["失败","shībài","to fail"]],"chunks":[["嗦粉","noodle slurping"],["失败。","failed"]],"tip":"A task followed by 失败 sounds like a game result. No subject is needed.","context":["朋友在画面外用四个字宣布结果。","What makes this sound like a verdict?"]},{"n":16,"zh":"嗦了一点啊！","en":"I slurped a little!","simple":"我还是嗦了一点的！","key":[["一点","yìdiǎn","a little"],["啊","a","particle adding emphasis"]],"chunks":[["嗦了","I did slurp"],["一点啊！","a little!"]],"tip":"一点 concedes it was only a little. The final 啊 pushes back against the verdict.","context":["他不服气，想让朋友算他成功了一点。","Which words admit he only partly succeeded?"]},{"n":17,"zh":"很好吃。","en":"Very tasty.","simple":"味道很好。","key":[["好吃","hǎochī","tasty"]],"chunks":[["很","very"],["好吃。","tasty"]],"tip":"好吃 evaluates food. The repeated captions make this short compliment feel much stronger.","context":["嗦粉没成功，味道却得了九分。","Which score on screen backs up his verdict?"]},{"n":18,"zh":"第二天，生榨粉。","en":"Day two, freshly pressed rice noodles.","simple":"第二天吃生榨粉。","key":[["生榨粉","shēngzhàfěn","freshly pressed rice noodles"]],"chunks":[["第二天，","day two"],["生榨粉。","freshly pressed rice noodles"]],"tip":"Listen for 第 plus a number and 天. Only the day and dish change in this recurring introduction.","context":["新的一天也换了一种粉。","How does this introduction echo day one?"]},{"n":19,"zh":"我这是第一次吃，听说特别酸。","en":"This is my first time eating it. I heard it’s especially sour.","simple":"我没吃过，听别人说很酸。","key":[["第一次","dì yī cì","first time"],["听说","tīngshuō","to hear that"]],"chunks":[["我这是第一次吃，","it’s my first time trying this"],["听说特别酸。","I hear it’s very sour"]],"tip":"听说 flags secondhand information. He can describe an expectation before he takes a bite.","context":["他说的是别人告诉他的味道。","Has he tasted the sourness himself yet?"]},{"n":20,"zh":"酸的窝，你吃过吗？","en":"It’s sour, you know. Have you had it?","simple":"这个有点酸哦，你以前吃过吗？","key":[["酸","suān","sour"],["吃过","chī guo","to have tried before"]],"chunks":[["酸的窝，","it’s sour, you know"],["你吃过吗？","have you tried it before?"]],"tip":"窝 spells out a conversational sound here, much like 哦. 过 asks about prior experience.","context":["店主先提醒味道，再问他熟不熟悉。","Why might the shop owner ask this before serving him?"]},{"n":21,"zh":"酸的？？","en":"Sour??","simple":"你说它是酸的？","key":[["酸的","suān de","sour"]],"chunks":[["酸的？？","sour?!"]],"tip":"He echoes one description with rising intonation. That alone can ask for confirmation.","context":["他重复店主刚说的味道，显得很惊讶。","Try saying 酸的 once in surprise and once as a statement."]},{"n":22,"zh":"本身就是酸的。","en":"It’s naturally sour.","simple":"这种粉本来就酸。","key":[["本身","běnshēn","in itself"],["就是","jiù shì","simply is"]],"chunks":[["本身","by nature"],["就是酸的。","it’s sour"]],"tip":"本身就 presents a feature as part of the food itself. The owner treats the sourness as expected.","context":["店主在解释这种粉本来的味道。","Why does the owner sound less surprised than the creator?"]},{"n":23,"zh":"就是那个味道，那种发酵的味道。","en":"It’s that smell, that fermented smell.","simple":"就是那种发酵后的味道。","key":[["发酵","fājiào","to ferment"],["味道","wèidao","smell or taste"]],"chunks":[["就是那个味道，","it’s that smell"],["那种发酵的味道。","that fermented smell"]],"tip":"He starts with a vague 那个 and then names the smell more precisely. This is a natural spoken repair.","context":["变绿的脸让人以为他不喜欢这种味道。","What reaction would you predict from the green face?"]},{"n":24,"zh":"嗯，这个不错啊。","en":"Mm, this is not bad.","simple":"嗯，这个挺好吃。","key":[["不错","búcuò","pretty good"]],"chunks":[["嗯，","mm"],["这个不错啊。","this is pretty good!"]],"tip":"不错 is a common compliment. The pause before 这个 and final 啊 suggest pleasant surprise.","context":["尝过以后，他的评价比表情暗示的更好。","How does his verdict compare with the earlier visual effect?"]},{"n":25,"zh":"有一点酸的，但是我特别能接受。","en":"It’s a little sour, but I’m totally fine with it.","simple":"有点酸，不过我完全吃得惯。","key":[["有一点","yǒu yìdiǎn","a little"],["能接受","néng jiēshòu","to be fine with"]],"chunks":[["有一点酸的，","it’s a little sour"],["但是","but"],["我特别能接受。","I’m completely fine with it"]],"tip":"Listen after 但是 for his main judgment. 特别 strengthens how well he handles the sourness.","context":["他承认有酸味，也说自己吃得惯。","Does the sourness put him off?"]},{"n":26,"zh":"第三天了，我们继续好好嗦。","en":"Day three already! Let’s keep working on our slurping.","simple":"到第三天了，咱们接着嗦粉吧。","key":[["继续","jìxù","to continue"],["好好","hǎohāo","properly, with care"]],"chunks":[["第三天了，","it’s day three"],["我们继续","let’s keep going"],["好好嗦。","and give slurping our best shot"]],"tip":"了 marks the arrival of another day. 好好 before a verb encourages doing it properly.","context":["他用我们把观众也带进挑战。","Who might 我们 include besides the creator?"]},{"n":27,"zh":"哇，好辣！","en":"Wow, that’s spicy!","simple":"哇，太辣了！","key":[["好辣","hǎo là","so spicy"]],"chunks":[["哇，","wow"],["好辣！","so spicy!"]],"tip":"好 before an adjective means “so” in an exclamation. Listen to how strongly he says 辣.","context":["脸变红、耳朵冒烟都在强调辣。","Which visual effect tells you how spicy it feels?"]},{"n":27,"zh":"这是微辣吗？","en":"Is this really what they call mild?","simple":"这真的只是一点点辣吗？","key":[["微辣","wēilà","mildly spicy"]],"chunks":[["这是","is this"],["微辣吗？","mildly spicy?"]],"tip":"微 means “slightly.” His reaction makes this question sound skeptical.","context":["他说微辣时，表情却像是辣坏了。","Would you take 微辣 literally after his reaction?"]},{"n":28,"zh":"老友其实我都搞不清楚，它里面都有什么样的东西。","en":"Honestly, I can’t even tell what goes into laoyou noodles.","simple":"我其实不清楚老友粉里有什么。","key":[["搞不清楚","gǎo bu qīngchu","can’t figure out"],["里面","lǐmiàn","inside"]],"chunks":[["老友","as for laoyou noodles"],["其实我都搞不清楚，","I honestly can’t even tell"],["它里面都有什么样的东西。","what all goes into them"]],"tip":"老友 introduces the dish. The first 都 adds emphasis, and the second asks about the whole range of ingredients.","context":["脑袋旁边的乱线表现了他的困惑。","What is he puzzled about, the recipe or the name?"]},{"n":29,"zh":"但是我吃得少的原因，就是因为我老婆总是吓我。","en":"But the reason I eat it so little is that my wife always scares me.","simple":"我很少吃，因为我老婆老是吓我。","key":[["原因","yuányīn","reason"],["吓","xià","to scare"]],"chunks":[["但是我吃得少的原因，","but the reason I rarely have it"],["就是因为","comes down to this"],["我老婆总是吓我。","my wife keeps scaring me"]],"tip":"The spoken pairing 原因…就是因为 gives the reason extra buildup. 总是 makes it a recurring event.","context":["他把很少吃老友粉的原因推到妻子身上。","Who gets the blame in his version of the story?"]},{"n":30,"zh":"酸笋在你最讨厌的排行榜排第几啊？","en":"Where do pickled bamboo shoots rank on your most-hated list?","simple":"你最讨厌的东西里，酸笋排第几？","key":[["酸笋","suānsǔn","pickled bamboo shoots"],["排第几","pái dì jǐ","where does it rank"]],"chunks":[["酸笋","pickled bamboo shoots"],["在你最讨厌的排行榜","on your list of least favorite things"],["排第几啊？","where do they rank?"]],"tip":"第几 asks for a position. The joke depends on noticing 讨厌 before you hear the ranking.","context":["这张排行榜比的是讨厌的程度。","Would first place be a compliment on this list?"]},{"n":31,"zh":"第一。","en":"Number one.","simple":"我最讨厌酸笋。","key":[["第一","dì yī","first place"]],"chunks":[["第一。","number one"]],"tip":"The question supplies the missing verb and the item being ranked. A number is enough to answer.","context":["妻子伸出一根手指，答案很干脆。","What does her raised finger tell you about the bamboo shoots?"]},{"n":32,"zh":"吃完了。","en":"All done.","simple":"我吃完了。","key":[["吃完","chī wán","to finish eating"]],"chunks":[["吃完了。","all done"]],"tip":"完 after 吃 gives the result. Compare 吃了, which only tells you he ate.","context":["说完这句，他就要给出评价。","What has he finished doing?"]},{"n":32,"zh":"没有生榨粉好吃，但是还可以。","en":"It’s not as tasty as the freshly pressed noodles, but it’s okay.","simple":"比不上生榨粉，不过还不错。","key":[["没有","méiyǒu","not as…as"],["还可以","hái kěyǐ","pretty decent"]],"chunks":[["没有生榨粉好吃，","not as tasty as the fresh-pressed noodles"],["但是还可以。","but still okay"]],"tip":"A 没有 B 好吃 puts B ahead of A. Here A is the dish he just finished.","context":["他先比较，再用还可以缓和批评。","Which dish would he rank higher?"]},{"n":33,"zh":"听说第一口怀疑人生，第二口有点意思，然后第三口就是完了，上瘾了。","en":"I hear the first bite makes you question your life choices, the second gets you interested, and by the third, you’re hooked.","simple":"听说第一口觉得怪，第二口觉得不错，第三口就停不下来了。","key":[["怀疑人生","huáiyí rénshēng","to question your life choices"],["上瘾","shàngyǐn","to get hooked"]],"chunks":[["听说","I hear"],["第一口怀疑人生，","bite one makes you question your life choices"],["第二口有点意思，","bite two is intriguing"],["然后第三口就是完了，","and by bite three it’s all over"],["上瘾了。","you’re hooked"]],"tip":"Count the three 口 as you listen. 完了 sounds ominous until 上瘾了 reveals the punchline.","context":["他用三口讲出从怀疑到喜欢的变化。","At which bite does curiosity turn into craving?"]},{"n":34,"zh":"但是我才不信，自己体验一下再说。","en":"But I don’t believe it. I’ll try it myself first.","simple":"我才不相信呢，先自己试试吧。","key":[["才不","cái bù","no way"],["再说","zài shuō","decide later"]],"chunks":[["但是我才不信，","but I don’t buy that"],["自己体验一下","let me try it myself"],["再说。","before I decide"]],"tip":"才不 is a forceful rejection. Doing something first and adding 再说 postpones judgment.","context":["他不急着相信别人，想亲自试试。","How would his tone change if he dropped 才?"]},{"n":35,"zh":"这个是不是不加酸笋就会被嫌弃？","en":"If I don’t add pickled bamboo shoots, will people look down on me?","simple":"要是不加酸笋，别人会嫌弃我吗？","key":[["加","jiā","to add"],["嫌弃","xiánqì","to look down on"]],"chunks":[["这个是不是","is it true that"],["不加酸笋","if I skip the bamboo shoots"],["就会被嫌弃？","people will judge me?"]],"tip":"是不是 frames the whole question. 被嫌弃 puts the focus on the person who might be judged.","context":["他开玩笑地担心自己的吃法不够地道。","What choice does he think other diners might judge?"]},{"n":36,"zh":"我不怕，因为比利时人法国人也吃螺，甚至吃蜗牛。","en":"I’m not scared. Belgians and French people eat snails too, even land snails.","simple":"我不怕，欧洲也有人吃螺，连蜗牛都吃。","key":[["螺","luó","snail"],["甚至","shènzhì","even"],["蜗牛","wōniú","land snail"]],"chunks":[["我不怕，","I’m not afraid"],["因为比利时人法国人","because Belgians and French people"],["也吃螺，","eat snails too"],["甚至吃蜗牛。","even land snails"]],"tip":"也 builds a point of comparison. 甚至 adds an example he expects to sound more surprising.","context":["他用熟悉的食物来给自己打气。","Which comparison makes the dish seem familiar to him?"]},{"n":37,"zh":"一点都不臭啊！","en":"It doesn’t stink at all!","simple":"一点臭味也没有！","key":[["一点都不","yìdiǎn dōu bù","not at all"],["臭","chòu","smelly"]],"chunks":[["一点都不","not at all"],["臭啊！","stinky!"]],"tip":"一点都不 before an adjective gives a strong negative. Try swapping 臭 for 辣.","context":["他说的跟之前听说的正好相反。","How would you say the dish isn’t spicy at all?"]},{"n":37,"zh":"我是不是感冒了？","en":"Do I have a cold?","simple":"难道我感冒了吗？","key":[["感冒","gǎnmào","to have a cold"]],"chunks":[["我是不是","could it be that I"],["感冒了？","have caught a cold?"]],"tip":"是不是 introduces a guess. 了 suggests that he might have developed a cold.","context":["闻不到臭味，他反过来怀疑自己的鼻子。","Why does he suddenly bring up a cold?"]},{"n":38,"zh":"怎么一点都不臭啊？","en":"How come it doesn’t stink at all?","simple":"怎么完全没有臭味？","key":[["怎么","zěnme","how come"],["一点都不","yìdiǎn dōu bù","not at all"]],"chunks":[["怎么","how come"],["一点都不臭啊？","it doesn’t stink at all?"]],"tip":"怎么 asks why reality differs from what he expected. 啊 lets his puzzlement show.","context":["他把刚才的感叹又说了一遍，这次变成疑问。","How does adding 怎么 turn the exclamation into a question?"]},{"n":38,"zh":"我听说很臭的。","en":"I heard it was really smelly.","simple":"别人跟我说它很臭。","key":[["听说","tīngshuō","to be told"],["臭","chòu","smelly"]],"chunks":[["我听说","I heard"],["很臭的。","it was really smelly"]],"tip":"The final 的 adds insistence to what he heard. Compare this with his own observation.","context":["他强调之前的传闻，顾客却笑了。","Whose experience is he reporting here?"]},{"n":39,"zh":"臭什么？？","en":"Stink? What stink?","simple":"哪里臭了？","key":[["什么","shénme","what, used here to push back"]],"chunks":[["臭什么？？","what stink?!"]],"tip":"An adjective followed by 什么 can challenge the idea itself. The employee is pushing back on 臭.","context":["店员不认同他的说法，反问了一句。","Does the employee want a list of smells?"]},{"n":40,"zh":"你觉得好吃吗？","en":"Do you think it’s tasty?","simple":"你喜欢这个味道吗？","key":[["觉得","juéde","to think or feel"],["好吃","hǎochī","tasty"]],"chunks":[["你觉得","do you think"],["好吃吗？","it tastes good?"]],"tip":"With 你觉得, the question invites a personal opinion. 好吃 focuses on taste.","context":["店员把话题从闻起来怎么样转到吃起来怎么样。","Which sense is the employee asking about now?"]},{"n":41,"zh":"好吃啊。","en":"Yes, it’s tasty.","simple":"嗯，挺好吃的。","key":[["好吃","hǎochī","tasty"]],"chunks":[["好吃","it’s delicious"],["啊。","of course!"]],"tip":"Echoing 好吃 answers the previous question directly. 啊 makes the agreement sound lively.","context":["他顺着店员的问题肯定了味道。","Which words does he repeat from the question?"]},{"n":42,"zh":"老友粉比这个可怕。","en":"Laoyou noodles are scarier than this.","simple":"我觉得老友粉更吓人。","key":[["比","bǐ","than"],["可怕","kěpà","scary"]],"chunks":[["老友粉","laoyou noodles"],["比这个","compared with this dish"],["可怕。","are scarier"]],"tip":"A 比 B 可怕 means A is scarier. 这个 points to the luosifen he’s eating now.","context":["他用可怕夸张地比较两次吃粉的体验。","Which earlier dish gave him a bigger scare?"]},{"n":43,"zh":"螺蛳粉的味道我能给8.5/10。","en":"I’d give the luosifen 8.5 out of 10 for flavor.","simple":"十分满分，我给螺蛳粉八点五分。","key":[["螺蛳粉","luósīfěn","luosifen, rice noodles in river snail broth"],["给","gěi","to award"]],"chunks":[["螺蛳粉的味道","as for the taste of luosifen"],["我能给","I’d give it"],["8.5/10。","eight and a half out of ten"]],"tip":"The food comes first as the topic, followed by the score. You can say 十分满分，我给八点五分.","context":["他竖起大拇指，配合较高的评分。","Does his gesture match the score?"]},{"n":44,"zh":"但是，有一说一啊，我刚才上厕所了。","en":"But, to be honest, I just went to the toilet.","simple":"不过说实话，我刚去过厕所。","key":[["有一说一","yǒu yī shuō yī","honestly"],["刚才","gāngcái","just now"]],"chunks":[["但是，","but"],["有一说一啊，","to be honest"],["我刚才上厕所了。","I just went to the bathroom"]],"tip":"有一说一 signals a candid aside. After a high score, 但是 prepares us for a catch.","context":["他突然提到厕所，给下一句笑话做铺垫。","What makes this shift in topic unexpected?"]},{"n":45,"zh":"可能这就是传说中的螺蛳粉味。","en":"Maybe that’s the legendary luosifen smell.","simple":"这可能就是大家常说的螺蛳粉的气味。","key":[["传说中","chuánshuō zhōng","much talked about"],["味","wèi","smell here"]],"chunks":[["可能这就是","maybe this is"],["传说中的","the legendary"],["螺蛳粉味。","smell of luosifen"]],"tip":"味 can refer to a smell. The bathroom remark and his earlier search for a stink give it a comic double meaning.","context":["开头没闻到的气味，到这里成了笑点。","Which earlier question about the smell does this joke bring back?"]},{"n":46,"zh":"第五天我们继续吃。","en":"On day five we keep eating.","simple":"第五天，接着吃粉。","key":[["第五天","dì wǔ tiān","day five"],["继续","jìxù","to continue"]],"chunks":[["第五天","on day five"],["我们继续吃。","we keep eating"]],"tip":"Time comes before the subject here. 继续 links the new day to the same weeklong challenge.","context":["他没有说菜名，字幕补上了羊肉粉。","What extra information does the day-five caption give you?"]},{"n":47,"zh":"正好今天可以吃带汤的，因为这几天胃要休息一下。","en":"Today’s just right for noodles in broth. After the past few days, my stomach needs a break.","simple":"今天刚好能吃汤粉，让胃休息一下。","key":[["正好","zhènghǎo","just right"],["带汤的","dài tāng de","the kind served in broth"]],"chunks":[["正好今天可以吃","luckily today I can have"],["带汤的，","the kind with broth"],["因为这几天","because after these past few days"],["胃要休息一下。","my stomach needs a break"]],"tip":"带汤的 stands for noodles with broth. 正好 suggests that the timing suits him perfectly.","context":["他说胃也要休息，暗示前几天吃得很辛苦。","Why does a bowl of soup sound especially welcome today?"]},{"n":48,"zh":"广西人喝汤是不需要勺子的。","en":"Guangxi people don’t need a spoon to drink soup.","simple":"在广西，喝汤可以不用勺子。","key":[["需要","xūyào","to need"],["勺子","sháozi","spoon"]],"chunks":[["广西人喝汤","when people in Guangxi drink soup"],["是不需要勺子的。","they don’t need a spoon"]],"tip":"是…的 makes the statement sound emphatic. Keep the whole phrase 不需要 together as you listen.","context":["表弟用肯定的语气开玩笑，说起当地吃法。","How could you describe your own habit without speaking for everyone?"]},{"n":49,"zh":"第六天我们吃了玉林牛巴粉。","en":"On day six we ate Yulin dried-beef noodles.","simple":"第六天，我们尝了玉林的牛巴粉。","key":[["玉林","Yùlín","Yulin, a city in Guangxi"],["牛巴粉","niúbāfěn","rice noodles with dried beef"]],"chunks":[["第六天","on day six"],["我们吃了","we had"],["玉林牛巴粉。","Yulin rice noodles with dried beef"]],"tip":"Read the place name 玉林 first, then the dish 牛巴粉. A place can modify a food name directly.","context":["菜名前面加地名，点出地方特色。","Which part of the dish name tells you where it comes from?"]},{"n":50,"zh":"我无论是嗦粉还是吃面，越宽我就越喜欢。","en":"Whether I’m slurping rice noodles or eating wheat noodles, the wider they are, the more I like them.","simple":"米粉和面条我都爱吃宽的，越宽越好。","key":[["无论","wúlùn","regardless of"],["还是","háishi","or, linking alternatives"],["越","yuè","the more, used in pairs"]],"chunks":[["我无论是嗦粉","whether I’m slurping rice noodles"],["还是吃面，","or eating wheat noodles"],["越宽","the wider they are"],["我就越喜欢。","the more I like them"]],"tip":"Listen for the two alternatives after 无论 and 还是. Then pair the two 越 to hear how width affects his preference.","context":["他把两类面食放在一起说，强调共同的喜好。","Try replacing 宽 with 辣 to describe a different preference."]},{"n":51,"zh":"唯一的缺点就是这个牛巴，嗦两分钟，剔两个小时牙。","en":"My only complaint is the dried beef. Two minutes of slurping, two hours of picking my teeth!","simple":"牛巴容易塞牙，吃得快，剔牙却要很久。","key":[["缺点","quēdiǎn","drawback"],["剔","tī","to pick, as in 剔牙 (pick one’s teeth)"]],"chunks":[["唯一的缺点","the only drawback"],["就是这个牛巴，","is this dried beef"],["嗦两分钟，","two minutes of slurping"],["剔两个小时牙。","two hours of picking my teeth"]],"tip":"剔牙 splits around the duration 两个小时. The repeated 两 sets up the contrast between minutes and hours.","context":["他夸大剔牙的时间，逗大家笑。","Which two time units make the joke work?"]},{"n":52,"zh":"第七天吃了炒粉虫，拍个照给我妈妈，吓她一下。","en":"On day seven I had stir-fried worm-shaped noodles. I’ll take a picture to give my mom a little scare.","simple":"最后一天吃炒粉虫，我要拍照吓吓妈妈。","key":[["炒粉虫","chǎo fěnchóng","stir-fried worm-shaped rice noodles"],["拍个照","pāi ge zhào","to snap a photo"]],"chunks":[["第七天吃了炒粉虫，","on day seven I had stir-fried worm-shaped noodles"],["拍个照给我妈妈，","I’ll take a photo for my mom"],["吓她一下。","to give her a little scare"]],"tip":"拍个照 sounds casual. 一下 keeps the scare playful. 粉虫 are noodles shaped like little worms.","context":["粉虫的名字和形状让这个恶作剧有了可能。","What might his mother think she sees in the photo?"]},{"n":53,"zh":"这几天我真的感觉我可以继续吃米粉，因为根本就吃不腻。","en":"After this week I really think I could keep eating rice noodles. I just never get tired of them.","simple":"我觉得还能接着吃米粉，怎么吃也不腻。","key":[["根本就","gēnběn jiù","absolutely, for emphasis"],["吃不腻","chī bu nì","to never tire of eating something"]],"chunks":[["这几天我真的感觉","after these days I really feel"],["我可以继续吃米粉，","I could keep eating rice noodles"],["因为根本就吃不腻。","because I never get tired of them"]],"tip":"吃不腻 says he can keep eating without getting tired of it. 根本就 strengthens that negative result.","context":["这句话回应了第一天摊主说的吃腻。","How does his answer connect to the stall owner’s condition on day one?"]},{"n":54,"zh":"都还没吃砂锅粉、烧鸭粉、肠粉、桂林米粉、杀猪粉，还有很多很多粉。","en":"I still haven’t eaten clay-pot noodles, roast-duck noodles, rice rolls, Guilin noodles, pork noodles, and lots and lots more.","simple":"还有很多种粉我没试过。","key":[["还没","hái méi","haven’t yet"],["砂锅","shāguō","clay pot"],["烧鸭","shāoyā","roast duck"]],"chunks":[["都还没吃","I haven’t even tried"],["砂锅粉、烧鸭粉、","clay-pot noodles, roast-duck noodles"],["肠粉、桂林米粉、杀猪粉，","rice rolls, Guilin rice noodles, pork noodles"],["还有很多很多粉。","and there are so many more"]],"tip":"还没吃 applies to the whole list. The repeated 很多 makes it sound as though the list could go on forever.","context":["屏幕上的菜名一个个出现，说明一个星期也吃不完。","Can you catch two dish names before the next caption appears?"]},{"n":55,"zh":"下周再见！","en":"See you next week!","simple":"我们下个星期再见！","key":[["下周","xià zhōu","next week"],["再见","zàijiàn","see you"]],"chunks":[["下周","next week"],["再见！","see you!"]],"tip":"Put a time before 再见 to suggest when you’ll meet again. Try 明天见 for tomorrow.","context":["他用下周暗示还会有新内容。","When does he invite the audience back?"]},{"n":56,"zh":"关注我！","en":"Follow me!","simple":"别忘了关注我的账号！","key":[["关注","guānzhù","to follow an account"]],"chunks":[["关注","follow"],["我！","me!"]],"tip":"On social media, 关注我 asks viewers to follow an account. The short verb-plus-object line is a direct invitation.","context":["画面还提醒大家点赞、评论。","Which action does he say aloud, and which ones appear only on screen?"]}],"parts":[["一周只吃粉","A week of noodles","他说自己还没学会什么？","What does he say he hasn’t mastered yet?"],["卷筒粉有多粗？","A very wide noodle","一天三顿都吃粉，店家觉得可以吗？","What does the vendor say about eating noodles for every meal?"],["这算嗦粉吗？","Does that count?","他说自己失败了。旁边的人同意吗？","He calls it a failure. Does the other speaker agree?"],["第一次吃生榨粉","A sour first bite","听说特别酸，他尝过以后怎么说？","He’s heard it’s very sour. What does he say after a bite?"],["微辣有多辣？","How mild is mild?","他为什么问“这是微辣吗”？","Why does he question the word “mild”?"],["螺蛳粉臭不臭？","A surprising smell","他为什么怀疑自己感冒了？","Why does he wonder if he has a cold?"],["给螺蛳粉打分","Rating the noodles","打完分，他又补了一句什么玩笑？","What joke does he add after giving his score?"],["最后三天","The final three days","他说嗦两分钟、剔两个小时牙。牛巴吃起来怎么样？","What do two minutes of slurping and two hours of flossing tell you about the beef?"],["一周后还想吃吗？","Still hungry for more?","他列出一长串粉名，想说明什么？","Why does he list so many more kinds of noodles?"]],"durations":{"f":[3.12,3.072,3.048,2.712,2.904,2.424,2.28,2.304,3.576,4.08,3.672,2.088,2.736,1.872,1.872,1.872,1.872,2.4,3.528,2.352,1.872,1.944,3.6,2.16,3.528,3.144,3.576,4.752,5.304,3.912,1.872,4.824,6.912,3.72,3.552,5.256,3.816,4.056,1.872,1.944,1.872,2.4,3.672,3.984,3.264,2.496,5.064,3.216,3.144,4.368,5.568,4.992,5.688,7.632,1.872,1.872],"m":[2.952,2.856,2.856,2.688,2.832,2.16,2.16,2.16,3.168,3.96,3.264,2.16,2.736,1.872,1.872,1.56,1.872,2.16,3.12,2.256,1.872,1.896,3.144,1.896,3.096,2.784,3.264,4.32,4.752,3.672,1.872,4.296,6.384,3.528,3.432,4.632,3.624,3.792,1.872,1.872,1.872,2.184,3.288,3.648,3.168,2.256,4.512,2.856,2.952,4.176,5.016,4.464,5.4,7.128,1.872,1.872]},"cuts":{"f":{"27":1.68,"32":1.32,"37":1.75,"38":1.96},"m":{"27":1.57,"32":1.27,"37":1.75,"38":1.91}}},"3":{"notes":[{"n":1,"zh":"我牙齿都快掉了，它甜到这个程度。","en":"It’s so sweet my teeth are about to fall out!","simple":"甜得我牙都要掉了。","key":[["程度","chéngdù","degree, extent"]],"chunks":[["我牙齿都快掉了，","my teeth are about to fall out"],["它甜到这个程度。","that’s how sweet it is"]],"tip":"快…了 means something is about to happen. The speaker gives the exaggerated result first, then tells you why.","context":["流泪特效配上“掉牙”，一开场就把甜味夸大了。","Do the tears and the line about teeth sound serious or playful?"]},{"n":2,"zh":"没有比这个更好吃的。","en":"Nothing tastes better than this.","simple":"这是最好吃的。","key":[["好吃","hǎochī","tasty"]],"chunks":[["没有","there’s nothing"],["比这个","compared with this"],["更好吃的。","that tastes better"]],"tip":"没有比 X 更…的 puts X at the top. The final 的 stands in for the thing being compared.","context":["先说“最好吃”，把食物的名字留到后面。","Which food do you think this praise is for?"]},{"n":3,"zh":"世界上最好吃的东西就是这些。","en":"These are the tastiest things in the world.","simple":"这些东西最好吃。","key":[["就是","jiùshì","are exactly"]],"chunks":[["世界上","in the world"],["最好吃的东西","the tastiest things"],["就是这些。","are these right here"]],"tip":"最 goes directly before 好吃. 的 links the description to 东西.","context":["“这些”指向镜头前的食物，要结合画面来理解。","What is he showing you as he says 这些?"]},{"n":4,"zh":"今天给你们去德国的超市花一百块钱，看一下能买什么呢？","en":"Let’s see what 100 yuan can buy at a German supermarket.","simple":"今天我去德国超市，看看一百元能买什么。","key":[["超市","chāoshì","supermarket"],["块钱","kuài qián","yuan, in everyday speech"]],"chunks":[["今天给你们去德国的超市","today I’m taking you to a German supermarket"],["花一百块钱，","to spend 100 yuan"],["看一下","let’s see"],["能买什么呢？","what that can buy"]],"tip":"看一下 makes this an invitation to find out together. The question word 什么 stays after 买.","context":["他举起一百元，让大家马上看懂这次挑战的规则。","How does holding up the banknote help explain the challenge?"]},{"n":5,"zh":"呃，100块钱要先汇到欧元，不然的话这个他不给我们东西。","en":"Uh, we have to change the 100 yuan into euros first or they won’t sell us anything.","simple":"先把钱换成欧元，才能买东西。","key":[["欧元","ōuyuán","euro"],["不然的话","bùrán de huà","otherwise"]],"chunks":[["呃，100块钱","uh, the 100 yuan"],["要先汇到欧元，","has to be converted into euros first"],["不然的话","otherwise"],["这个他不给我们东西。","they won’t give us anything"]],"tip":"先 marks the first step. For changing currency, try 把人民币换成欧元. 这个 here buys the speaker time.","context":["他用“不给我们东西”开玩笑，顺便解释为什么要换钱。","How would you explain the currency exchange in one short sentence?"]},{"n":6,"zh":"所以14欧。","en":"So that comes to 14 euros.","simple":"换完是十四欧元。","key":[["欧","ōu","short for euro"]],"chunks":[["所以","so"],["14欧。","14 euros"]],"tip":"欧 is short for 欧元. The previous line supplies the missing action of exchanging money.","context":["他特意强调“十四欧”，后面的价格都要跟这个预算比。","How much of the budget would a seven-euro item use?"]},{"n":7,"zh":"这边有德国的蛋糕，非常典型的德国的蛋糕。","en":"Here’s a cake you’d typically find in Germany.","simple":"这是很典型的德国蛋糕。","key":[["典型","diǎnxíng","typical, representative"]],"chunks":[["这边有德国的蛋糕，","here’s a German cake"],["非常典型的","a very typical"],["德国的蛋糕。","German cake"]],"tip":"The second phrase repeats the noun with a new description. 非常典型的 goes before the cake it describes.","context":["他说了两次“德国的蛋糕”，第二次加上了自己的判断。","What does the repeated phrase add the second time?"]},{"n":8,"zh":"但是这个太贵了，一个是在差不多4-5欧左右。","en":"But that’s too expensive. One costs about four or five euros.","simple":"太贵了，一个大概四五欧元。","key":[["差不多","chàbuduō","about"],["左右","zuǒyòu","approximately"]],"chunks":[["但是这个太贵了，","but that’s too expensive"],["一个是在","one costs"],["差不多4-5欧左右。","about four or five euros"]],"tip":"差不多 comes before an amount and 左右 after it. For a concise estimate, use either one.","context":["屏幕上的“太贵了”说的是他对价格的感受。","Would you spend four or five euros on cake with only fourteen to spend?"]},{"n":9,"zh":"不行，这个太不行。","en":"Nope. That’s really out of the question.","simple":"不行，不能买这个。","key":[["不行","bù xíng","won’t do"]],"chunks":[["不行，","no way"],["这个太不行。","this really won’t do"]],"tip":"太 adds force to 不行 in a casual reaction. Repeating the judgment makes the rejection sound final.","context":["字幕“一下就花没了”补出了他放弃蛋糕的原因。","Does he dislike the cake, or is he worried about his budget?"]},{"n":10,"zh":"这个是我家乡的一个特色，只有在这边有啊。","en":"This is a specialty from my hometown. You can only get it here.","simple":"这是我家乡的特产，别的地方买不到。","key":[["家乡","jiāxiāng","hometown"],["特色","tèsè","local specialty here"]],"chunks":[["这个是我家乡的一个特色，","this is a specialty from my hometown"],["只有在这边","only around here"],["有啊。","can you find it"]],"tip":"The first 有 in 只有 restricts the location. The last 有 says the item is available there.","context":["他说只有家乡才有，却先不说名字，让人好奇。","What detail makes this item sound worth trying?"]},{"n":11,"zh":"能猜得出来这个是什么呢？","en":"Can you guess what this is?","simple":"你们能猜到这是什么吗？","key":[["猜得出来","cāi de chūlái","can figure it out"]],"chunks":[["能猜得出来","can you guess"],["这个是什么呢？","what this is?"]],"tip":"猜得出来 asks if you can reach an answer by guessing. Its negative form is 猜不出来.","context":["画面上的问号跟提问一起，给观众留出猜的机会。","How would you reply if you had no idea?"]},{"n":11,"zh":"我们一会看得到啊。","en":"We’ll find out in a moment.","simple":"等一下我们就能看到了。","key":[["一会","yíhuì","in a moment"],["看得到","kàn de dào","can see"]],"chunks":[["我们一会","in a moment we"],["看得到啊。","will get to see it"]],"tip":"一会 tells you when. 看得到 says it will be possible to see the answer.","context":["“一会”把答案往后放，让大家继续看。","What reason does he give viewers to keep watching?"]},{"n":12,"zh":"1.99欧。","en":"It’s 1.99 euros.","simple":"这个卖一点九九欧元。","key":[["欧","ōu","euro"]],"chunks":[["1.99","one point nine nine"],["欧。","euros"]],"tip":"For a decimal price, read the digits separately after 点, as in 一点九九欧.","context":["他说出价格，字幕“划算”又加了一层评价。","Which part tells you it’s a good deal, the price or the caption?"]},{"n":13,"zh":"德国人最爱的是他们面包上面的黄油，所以黄油不能缺。","en":"Germans love butter on their bread, so butter is a must.","simple":"德国人喜欢在面包上抹黄油，所以要买黄油。","key":[["黄油","huángyóu","butter"],["不能缺","bù néng quē","can’t do without"]],"chunks":[["德国人最爱的是","what Germans love most is"],["他们面包上面的黄油，","the butter on their bread"],["所以","so"],["黄油不能缺。","butter is a must"]],"tip":"最爱的是 sets up a reveal. Listen for the noun after 是 to learn what the speaker values.","context":["他用自己的饮食经验来解释为什么要买黄油。","What would you call a must-have on your own shopping list?"]},{"n":14,"zh":"这一排全都是黄油。","en":"This whole row is butter.","simple":"这一排都是黄油。","key":[["排","pái","row"],["全都","quándōu","all, every one"]],"chunks":[["这一排","this row"],["全都是黄油。","is all butter"]],"tip":"排 counts things arranged in a line. 全都 emphasizes that the description covers the entire row.","context":["手指划过货架，帮观众看出“一排”有多长。","How does his gesture help you understand 排?"]},{"n":14,"zh":"哦～还有猪油！","en":"Oh, there’s lard too!","simple":"哦，还有猪油！","key":[["猪油","zhūyóu","lard"]],"chunks":[["哦～","oh!"],["还有猪油！","there’s lard too!"]],"tip":"还有 adds something to a list. Stretching 哦 makes it sound like a fresh discovery.","context":["刚说全是黄油，他又发现了猪油，语气一下变了。","Why is 还有 funny right after 全都是?"]},{"n":15,"zh":"有一个德国的fleischsalat，肉沙拉这个我从小爱吃。","en":"Here’s a German meat salad called Fleischsalat. I’ve loved it since I was little.","simple":"这是德国肉沙拉，我小时候就很喜欢吃。","key":[["肉沙拉","ròu shālā","meat salad"],["从小","cóngxiǎo","since childhood"]],"chunks":[["有一个德国的fleischsalat，","here’s a German Fleischsalat"],["肉沙拉这个","this meat salad"],["我从小爱吃。","I’ve loved since I was little"]],"tip":"The speaker gives the German name followed by its Chinese meaning. 从小 places the start of a habit in childhood.","context":["从介绍食物转到自己的童年，话题变得更亲切。","What food could you introduce with 我从小就爱吃?"]},{"n":16,"zh":"你们肯定没有吃过。","en":"I bet you’ve never tried this.","simple":"我猜你们都没吃过这个。","key":[["肯定","kěndìng","surely"],["吃过","chī guo","have tried before"]],"chunks":[["你们肯定","I bet you"],["没有吃过。","have never tried it"]],"tip":"过 after a verb marks experience. Use 没有…过 to say it has never happened.","context":["他用“肯定”大胆猜观众的经历，吃过的人很容易接话。","How could you playfully prove him wrong using 吃过?"]},{"n":17,"zh":"这边有各种样的芝士，但这个我们就不买，太贵了。","en":"There are all kinds of cheese here, but we’ll skip this one. It’s too expensive.","simple":"这里芝士很多，但太贵了，我们不买。","key":[["芝士","zhīshì","cheese"],["太贵了","tài guì le","too expensive"]],"chunks":[["这边有各种样的芝士，","there are all kinds of cheese here"],["但这个我们就不买，","but we’ll skip this one"],["太贵了。","it’s too expensive"]],"tip":"这个 comes before 我们 to single out the item under discussion. A common way to say “all kinds” is 各种各样的.","context":["他先说不买，再补上理由，像在和朋友一起逛超市。","Which comes first here, the decision or the reason?"]},{"n":18,"zh":"不然的话我们就超标了。","en":"Otherwise we’d go over budget.","simple":"买了就会超过预算。","key":[["超标","chāobiāo","exceed a limit"]],"chunks":[["不然的话","otherwise"],["我们就超标了。","we’d go over budget"]],"tip":"不然的话…就… introduces the consequence of taking a different action. Here that action is buying the cheese.","context":["字幕“得省着点儿花”提醒大家还在做预算挑战。","Which choice would push the total over the limit?"]},{"n":19,"zh":"我们在德国是一个爱吃酸奶的一个大国。","en":"We Germans are big yogurt lovers.","simple":"我们德国人很喜欢吃酸奶。","key":[["爱吃","ài chī","love eating"],["酸奶","suānnǎi","yogurt"]],"chunks":[["我们在德国","we in Germany"],["是一个爱吃酸奶的","are a yogurt-loving"],["一个大国。","nation"]],"tip":"The speaker repeats 一个 while speaking. In a shorter version, say 德国人很爱吃酸奶.","context":["他说“爱吃”时加重了语气，字幕也跟着喊“买买买”。","How does the caption 买买买 echo his enthusiasm?"]},{"n":20,"zh":"一杯一杯的酸奶有各种各样的口味。","en":"There are cups and cups of yogurt in all kinds of flavors.","simple":"一杯杯的酸奶有很多种味道。","key":[["各种各样","gè zhǒng gè yàng","all kinds of"],["口味","kǒuwèi","flavor"]],"chunks":[["一杯一杯的酸奶","cups and cups of yogurt"],["有各种各样的口味。","come in all kinds of flavors"]],"tip":"Repeating 一杯 brings the individual cups to mind. 各种各样的 describes the range of flavors.","context":["“一杯一杯”说数量，“各种各样”说选择多。","Which phrase makes you picture a shelf full of yogurt?"]},{"n":21,"zh":"德国是巧克力天堂，所以这边所有的巧克力又大又便宜。","en":"Germany is chocolate heaven. The chocolate here comes in big bars at low prices.","simple":"德国有很多巧克力，块头大，价钱也低。","key":[["天堂","tiāntáng","paradise"],["便宜","piányi","inexpensive"]],"chunks":[["德国是巧克力天堂，","Germany is chocolate heaven"],["所以这边所有的巧克力","so all the chocolate here"],["又大又便宜。","is both big and inexpensive"]],"tip":"又…又… pairs two qualities of one thing. Try 又香又甜 for something fragrant and sweet.","context":["他先说“天堂”，再讲自己为什么这么喜欢这里的巧克力。","Which two qualities make this “chocolate heaven” for him?"]},{"n":22,"zh":"你们看，2欧这么大的strawberry cheesecake。","en":"Look at the size of this strawberry cheesecake chocolate bar for two euros!","simple":"你们看，这么大一块草莓芝士蛋糕味的巧克力才两欧。","key":[["你们看","nǐmen kàn","look, everyone"],["这么大","zhème dà","this big"]],"chunks":[["你们看，","look, everyone"],["2欧","two euros"],["这么大的strawberry cheesecake。","for a strawberry cheesecake bar this big"]],"tip":"这么大 points to a size you can see. Putting the price first highlights the bargain.","context":["“你们看”把目光引向实物，字幕“超实惠”点出他的评价。","What do you need to see to understand 这么大?"]},{"n":23,"zh":"OK呢，我们现在到家了。","en":"Okay, we’re home now.","simple":"好了，我们到家了。","key":[["到家","dào jiā","get home"]],"chunks":[["OK呢，","okay"],["我们现在","we’re now"],["到家了。","back home"]],"tip":"到家了 announces a change of location. 现在 draws attention to the new scene.","context":["地点从超市换到家里，接下来就可以试吃了。","What do you expect him to do now that he’s home?"]},{"n":24,"zh":"然后我们花了11点多一丢丢欧，换成人民币的话86人民币。","en":"We spent just over eleven euros, about 86 yuan.","simple":"我们花了十一欧多一点，约合八十六元人民币。","key":[["一丢丢","yì diūdiū","a tiny bit"],["换成","huàn chéng","convert into"]],"chunks":[["然后我们花了","then we spent"],["11点多一丢丢欧，","just a little over eleven euros"],["换成人民币的话","in Chinese currency"],["86人民币。","86 yuan"]],"tip":"For a small amount over a price, try 十一欧多一点. 一丢丢 is a playful way to say 一点.","context":["他把欧元换算成人民币，方便大家对照开头的一百元。","Did he use up the full 100-yuan budget?"]},{"n":25,"zh":"那我看第一个才两欧，跟我的小手臂一样大。","en":"This first one cost just two euros and it’s as big as my forearm.","simple":"第一样只要两欧，有我的小臂那么大。","key":[["才","cái","only, less than expected"],["一样大","yíyàng dà","the same size"]],"chunks":[["那我看第一个","now let’s look at the first one"],["才两欧，","only two euros"],["跟我的小手臂一样大。","as big as my forearm"]],"tip":"跟 X 一样大 compares sizes. 才 before a price suggests the speaker thinks it’s low.","context":["他用自己的手臂作比较，比只说“很大”更直观。","What familiar object would you use to show the size?"]},{"n":26,"zh":"你拆开了之后，它里面长这样：饼干、巧克力、草莓酱。","en":"Open it up and you’ll see cookie, chocolate and strawberry jam inside.","simple":"打开后，里面有饼干、巧克力和草莓酱。","key":[["拆开","chāikāi","open a package"],["长这样","zhǎng zhèyàng","look like this"]],"chunks":[["你拆开了之后，","once you open it"],["它里面长这样：","here’s what the inside looks like"],["饼干、巧克力、草莓酱。","cookie, chocolate and strawberry jam"]],"tip":"Put 之后 after an action to mean “after doing it.” 长 is pronounced zhǎng when describing appearance.","context":["“长这样”先引导大家看，再一一说出里面有什么。","Which phrase cues you to look at the inside?"]},{"n":27,"zh":"但这个会容易腻，我的牙齿都快掉了，它甜到这个程度。","en":"But it gets too rich pretty quickly. It’s so sweet I feel like my teeth are falling out.","simple":"这个太甜了，吃一点就腻了。","key":[["腻","nì","cloying, too rich"],["甜","tián","sweet"]],"chunks":[["但这个会容易腻，","but it gets too rich easily"],["我的牙齿都快掉了，","my teeth are about to fall out"],["它甜到这个程度。","it’s that sweet"]],"tip":"甜 describes the taste. 腻 adds the feeling of having had enough, even after just a few bites.","context":["开头的“掉牙”又出现了，这次终于知道说的是哪样东西。","How does this moment explain the joke at the beginning?"]},{"n":28,"zh":"第二个是我从小特别喜欢的……Maxiking！","en":"The second one is a childhood favorite of mine… Maxiking!","simple":"第二样是我小时候就爱吃的 Maxiking。","key":[["第二个","dì èr ge","the second one"],["特别","tèbié","especially"]],"chunks":[["第二个是","the second one is"],["我从小特别喜欢的……","something I’ve loved since I was little…"],["Maxiking！","Maxiking!"]],"tip":"The description ending in 的 comes before the name. Listen through the pause to find out what it describes.","context":["他故意停一下才报名字，爱心特效也在表达喜欢。","What does the pause before the name make you anticipate?"]},{"n":29,"zh":"它跟图片一模一样。","en":"It looks exactly like the picture.","simple":"它和照片看起来完全一样。","key":[["一模一样","yì mú yí yàng","exactly alike"]],"chunks":[["它跟图片","it and the picture"],["一模一样。","look exactly alike"]],"tip":"跟…一模一样 strengthens 跟…一样. Read 模 as mú in this expression.","context":["试吃时还可以评价实物和包装图像不像。","How could you describe an item that looks just like its photo?"]},{"n":30,"zh":"这个要放到冰箱，因为外面那个巧克力和饼干碎，它是冻起来的。","en":"This needs to go in the fridge because the chocolate and cookie crumbs on the outside are frozen.","simple":"这个要冷藏，外面的巧克力和饼干碎是冻过的。","key":[["冰箱","bīngxiāng","refrigerator"],["饼干碎","bǐnggān suì","cookie crumbs"]],"chunks":[["这个要放到冰箱，","this needs to go in the fridge"],["因为外面那个巧克力和饼干碎，","because the chocolate and cookie crumbs outside"],["它是冻起来的。","are frozen"]],"tip":"要 gives an instruction. 因为 introduces the explanation, and 它 picks up the coating he just described.","context":["他从说外观转到提醒大家怎么保存。","Which word signals that he’s about to give a reason?"]},{"n":31,"zh":"对我来说童年回忆，没有比这个更好吃的。","en":"It brings back childhood memories for me. Nothing tastes better.","simple":"它让我想起小时候，我觉得它最好吃。","key":[["对我来说","duì wǒ lái shuō","for me"],["童年回忆","tóngnián huíyì","childhood memories"]],"chunks":[["对我来说","for me"],["童年回忆，","a childhood memory"],["没有比这个更好吃的。","nothing tastes better"]],"tip":"The speaker leaves out 这是 before 童年回忆. 对我来说 frames what follows as a personal view.","context":["开头说的“最好吃”有了理由，味道里还有童年的记忆。","How does knowing his childhood connection change the way you hear his praise?"]},{"n":32,"zh":"第三个，翻译到中文我应该会叫它果冻dongdongduangduang的那种东西。","en":"For the third one, I’d probably call it a wobbly jelly in Chinese.","simple":"第三样我会叫它会晃的果冻。","key":[["果冻","guǒdòng","jelly dessert"],["那种","nà zhǒng","that kind of"]],"chunks":[["第三个，","the third one"],["翻译到中文","in Chinese"],["我应该会叫它","I’d probably call it"],["果冻dongdongduangduang的那种东西。","one of those jiggly jelly things"]],"tip":"我应该会叫它 offers a possible name. The sounds after 果冻 imitate the wobble.","context":["不知道确切的中文名字时，他用熟悉的食物和声音来形容。","How would you describe an unfamiliar dessert without naming it?"]},{"n":33,"zh":"但是没有水果的那个味道。","en":"But it doesn’t taste like fruit.","simple":"但它吃起来没有水果味。","key":[["水果","shuǐguǒ","fruit"],["味道","wèidao","taste, flavor"]],"chunks":[["但是没有","but it doesn’t have"],["水果的那个味道。","that fruity taste"]],"tip":"没有 takes a noun here. 水果的味道 can be shortened to 水果味.","context":["他刚把它比成果冻，又用“但是”提醒大家味道有区别。","Which part of the comparison with jelly does he qualify?"]},{"n":34,"zh":"香草酱流上去，然后就这样duangduangduang……","en":"The vanilla sauce runs over it, and then it goes wobble, wobble, wobble…","simple":"把香草酱浇上去，它就晃来晃去。","key":[["香草酱","xiāngcǎo jiàng","vanilla sauce"],["上去","shàngqu","up onto it"]],"chunks":[["香草酱流上去，","the vanilla sauce runs over it"],["然后就这样","and then, like this"],["duangduangduang……","wobble, wobble, wobble…"]],"tip":"上去 gives the direction of the sauce. 这样 draws attention to the motion demonstrated next.","context":["他一边晃勺子一边配音，让观众感受到果冻的质地。","What movement does duang imitate here?"]},{"n":35,"zh":"它们俩是一个完美的配合。","en":"Those two are a perfect match.","simple":"这两样配在一起正好。","key":[["俩","liǎ","the two of them"],["配合","pèihé","combination here"]],"chunks":[["它们俩","the two of them"],["是一个完美的配合。","are a perfect match"]],"tip":"俩 already means two, so 它们俩 needs no extra 个. For food, you can also say 它们俩很搭.","context":["前面分别介绍了果冻和香草酱，这里评价两样搭在一起的效果。","Which two things does 它们俩 refer to?"]},{"n":36,"zh":"另外一个是这个：klobmasse，土豆棉签球。","en":"Here’s another one, a potato mixture for making dumplings.","simple":"还有一种食物，是用土豆做的丸子。","key":[["另外一个","lìngwài yí ge","another one"],["土豆","tǔdòu","potato"]],"chunks":[["另外一个是这个：","here’s another one"],["klobmasse，","a potato dumpling mixture"],["土豆棉签球。","potato dumplings, in his words"]],"tip":"另外一个 introduces a new item. His playful label is unusual. 土豆丸子 is a clear way to describe the finished dumplings.","context":["他先说外文名，再试着用中文描述食物的形状。","What shape do you expect when you hear 球?"]},{"n":37,"zh":"你拿里面的泥把它揉成一个球，这个球像汤圆一样放到白开水。","en":"Roll the mash into a ball and put it in water, just as you would with tangyuan.","simple":"把土豆泥揉成球，像煮汤圆那样放进水里。","key":[["揉成","róu chéng","shape by rolling"],["汤圆","tāngyuán","glutinous rice balls"]],"chunks":[["你拿里面的泥","take the mash inside"],["把它揉成一个球，","roll it into a ball"],["这个球像汤圆一样","just like a rice ball"],["放到白开水。","put it in water"]],"tip":"把它揉成一个球 names the object, the action and the result. 成 introduces the new shape.","context":["他用大家熟悉的汤圆来解释德国丸子的做法。","What familiar dish helps you picture the cooking process?"]},{"n":38,"zh":"然后一旦它从地板……从锅底piu～飘在上面的话，你知道它好了。","en":"Once it floats up from the floor… from the bottom of the pot, whoosh, you know it’s done.","simple":"丸子从锅底浮上来，就说明熟了。","key":[["锅底","guōdǐ","bottom of the pot"],["一旦","yídàn","once, as soon as"]],"chunks":[["然后一旦它从地板……","then once it rises from the floor…"],["从锅底piu～","from the bottom of the pot, whoosh"],["飘在上面的话，","and floats to the top"],["你知道它好了。","you know it’s ready"]],"tip":"He starts with 地板 and corrects himself to 锅底. A concise version is 一旦浮起来，就熟了.","context":["说错词后他马上改口，字幕“嘴瓢了”也拿这个小失误开玩笑。","Which word corrects 地板, and what does it tell you about the setting?"]},{"n":39,"zh":"现在轮到非常典型的一个德国的东西：apfel grieben schmalz。","en":"Now it’s time for a German classic, a lard spread with apple and cracklings.","simple":"现在介绍一种很典型的德国苹果猪油酱。","key":[["轮到","lún dào","be someone’s or something’s turn"],["典型","diǎnxíng","typical"]],"chunks":[["现在轮到","now it’s time for"],["非常典型的一个德国的东西：","a very typical German item"],["apfel grieben schmalz。","an apple and crackling spread"]],"tip":"轮到 can introduce a food in a tasting sequence. In conversation, 轮到你了 means “your turn.”","context":["他说“轮到”来换话题，让每样食物像排队出场一样。","How does he signal a new item without giving a number?"]},{"n":40,"zh":"平时会怎么吃呢？","en":"How do people usually eat it?","simple":"平常怎么吃这个？","key":[["平时","píngshí","usually"],["怎么","zěnme","how"]],"chunks":[["平时","usually"],["会怎么吃呢？","how would you eat it?"]],"tip":"怎么 asks about the method. The speaker leaves out the food because he just introduced it.","context":["他替观众问出一个问题，为接下来的示范做准备。","What kind of demonstration would answer his question?"]},{"n":40,"zh":"拿这个猪油直接涂在面包上，然后就可以吃。","en":"Spread the lard right onto bread and it’s ready to eat.","simple":"把猪油抹在面包上就能吃了。","key":[["涂","tú","spread, smear"],["直接","zhíjiē","directly"]],"chunks":[["拿这个猪油","take this lard"],["直接涂在面包上，","spread it straight onto bread"],["然后就可以吃。","then it’s ready to eat"]],"tip":"涂在…上 says where to spread something. 就可以 suggests that this one step is enough.","context":["他自己回答刚才的问题，用“直接”强调吃法简单。","How many steps do you need before you can eat it?"]},{"n":41,"zh":"但是呢我会吃得更好一点：我拿我们的血肠，然后直接放上去啊。","en":"But I like to make it even better. I put some blood sausage right on top.","simple":"我还会加点血肠，这样更好吃。","key":[["血肠","xuècháng","blood sausage"],["更好一点","gèng hǎo yìdiǎn","a little better"]],"chunks":[["但是呢","but"],["我会吃得更好一点：","I like to make it a little better"],["我拿我们的血肠，","I take our blood sausage"],["然后直接放上去啊。","then put it right on top"]],"tip":"得 links 吃 to a description of how he eats. 上去 refers back to the bread already in view.","context":["从日常吃法转到个人吃法，“更好一点”说的是他的口味。","What makes his version different from the basic one?"]},{"n":42,"zh":"你现在肯定在问为什么它叫血肠，因为它是猪的血做出来。","en":"You’re probably wondering why it’s called blood sausage. It’s made with pig’s blood.","simple":"你可能想问为什么叫血肠。因为它是用猪血做的。","key":[["为什么","wèishénme","why"],["猪的血","zhū de xuè","pig’s blood"]],"chunks":[["你现在肯定在问","you must be wondering"],["为什么它叫血肠，","why it’s called blood sausage"],["因为它是猪的血做出来。","because it’s made with pig’s blood"]],"tip":"在问 introduces an imagined question. To name an ingredient, try 它是用猪血做的.","context":["他猜观众想问什么，紧接着就自己回答了。","What question does he answer before viewers can ask it?"]},{"n":43,"zh":"那个油在你整个嘴巴里面，特别好吃。","en":"That rich fat fills your whole mouth. It’s delicious.","simple":"满嘴都是油的香味，很好吃。","key":[["整个","zhěnggè","whole, entire"],["嘴巴","zuǐba","mouth"]],"chunks":[["那个油","that fat"],["在你整个嘴巴里面，","fills your whole mouth"],["特别好吃。","it’s delicious"]],"tip":"在…里面 places the sensation inside the mouth. 特别 makes 好吃 more emphatic.","context":["“满嘴是油”听起来可能有点腻，最后的“特别好吃”说明他很喜欢。","Which words make his reaction clearly positive?"]},{"n":44,"zh":"下一个是fleischsalat，我们试一下啊，这个直接放到面包上。","en":"Next up is Fleischsalat. Let’s try it on bread.","simple":"接下来试试肉沙拉，把它放在面包上。","key":[["下一个","xià yí ge","the next one"],["试一下","shì yíxià","give it a try"]],"chunks":[["下一个是fleischsalat，","next up is meat salad"],["我们试一下啊，","let’s give it a try"],["这个直接放到面包上。","this goes right onto bread"]],"tip":"我们试一下 includes viewers in the tasting. 放到…上 names where the food goes.","context":["又一次把食物放到面包上，为下一个玩笑做铺垫。","Which earlier food did he also put on bread?"]},{"n":45,"zh":"德国有什么东西不能放在面包上吗？","en":"Is there anything in Germany you can’t put on bread?","simple":"在德国，什么都能放在面包上吗？","key":[["不能","bù néng","can’t"],["面包","miànbāo","bread"]],"chunks":[["德国有什么东西","is there anything in Germany"],["不能放在面包上吗？","that can’t go on bread?"]],"tip":"有…吗 asks whether an exception exists. 不能放在面包上 describes the exception he has in mind.","context":["前面几样都配面包吃，他故意问有没有例外。","Is he expecting a list of exceptions, or setting up a joke?"]},{"n":45,"zh":"不，everything is放在面包上。","en":"Nope. Everything goes on bread.","simple":"没有，什么都能放在面包上。","key":[["放在","fàng zài","put on or in"]],"chunks":[["不，","nope"],["everything is","everything goes"],["放在面包上。","on bread"]],"tip":"不 answers the question about exceptions. For an all-Chinese version of the punchline, try 什么都能放在面包上.","context":["他突然换到英语，又切回中文，给夸张的回答加了节奏。","How would you deliver the same joke entirely in Chinese?"]},{"n":46,"zh":"啊，巨咸。","en":"Whoa, that’s super salty!","simple":"啊，太咸了！","key":[["巨咸","jù xián","super salty, informal"]],"chunks":[["啊，","whoa"],["巨咸。","super salty"]],"tip":"巨 before an adjective is a casual intensifier. 很咸 sounds more neutral.","context":["刚才还在开玩笑，试吃后只剩两个字评价味道。","Which sounds more like an instant reaction, 巨咸 or 比较咸?"]},{"n":47,"zh":"Last but not least, the milchreis，牛奶做出来的米布丁。","en":"Last but not least, Milchreis, a rice pudding made with milk.","simple":"最后一样是用牛奶做的米布丁。","key":[["米布丁","mǐ bùdīng","rice pudding"],["牛奶","niúnǎi","milk"]],"chunks":[["Last but not least, the milchreis，","last but not least, Milchreis"],["牛奶做出来的","made with milk"],["米布丁。","rice pudding"]],"tip":"做出来的 links the ingredient and the finished dish. Listen after 的 for the food being described.","context":["他先用英语引出最后一样，说完外文名又用中文解释。","Which part helps a viewer who doesn’t know the word Milchreis?"]},{"n":48,"zh":"牛奶里面煮开的大米，然后它是一个甜品。","en":"It’s rice cooked in milk and served as a dessert.","simple":"这是用牛奶煮米做的甜品。","key":[["大米","dàmǐ","rice"],["甜品","tiánpǐn","dessert"]],"chunks":[["牛奶里面煮开的","cooked in milk"],["大米，","rice"],["然后它是一个甜品。","and it’s a dessert"]],"tip":"The phrase before 的 describes how the rice is cooked. 然后 here adds information about the dish.","context":["介绍完原料和做法，他又点明了这道菜属于甜品。","What detail tells you where this dish might fit in a meal?"]},{"n":49,"zh":"世界上最好吃的东西就是这些，浓郁的樱桃的口味。","en":"These are the best things in the world. Such a rich cherry flavor!","simple":"我最喜欢这些，樱桃味特别浓。","key":[["浓郁","nóngyù","rich and intense"],["樱桃","yīngtáo","cherry"]],"chunks":[["世界上最好吃的东西","the tastiest things in the world"],["就是这些，","are these right here"],["浓郁的樱桃的口味。","such a rich cherry flavor"]],"tip":"He adds a flavor description after the praise. Try 樱桃味很浓 for a short, natural version.","context":["开头的夸奖再次出现，这次他还闭上眼睛细细品尝。","What does his expression add to the words 世界上最好吃?"]},{"n":50,"zh":"OK，我们今天花了100人民币，在超市里面买了我觉得最奇葩的或者最典型的德国的东西。","en":"Okay, today we spent 100 yuan at the supermarket on what I consider the most unusual or most typically German items.","simple":"今天我们用一百元的预算，买了我觉得最特别或最有德国特色的东西。","key":[["奇葩","qípā","outlandish, quirky"],["或者","huòzhě","or"]],"chunks":[["OK，我们今天花了100人民币，","okay, today we spent 100 yuan"],["在超市里面买了","at the supermarket we bought"],["我觉得最奇葩的","what I find the most unusual"],["或者最典型的德国的东西。","or the most typically German items"]],"tip":"我觉得 marks the choices as personal. Repeating 最 highlights two different reasons for picking an item.","context":["结尾又提“一百元”来呼应挑战，前面报出的实际花费是八十六元。","How does the challenge budget compare with the total he gave earlier?"]},{"n":51,"zh":"如果你们很喜欢的话记得评论。","en":"If you enjoyed it, remember to leave a comment.","simple":"如果喜欢这个视频，别忘了留言。","key":[["记得","jìde","remember to"],["评论","pínglùn","leave a comment"]],"chunks":[["如果你们很喜欢的话","if you really liked it"],["记得评论。","remember to comment"]],"tip":"如果…的话 frames a condition. 记得 plus a verb is a friendly reminder to act.","context":["他说出希望观众做的事，让看视频的人也能参与。","What would you comment about the food you most want to try?"]},{"n":52,"zh":"OK溜了，mua，拜拜！","en":"Okay, I’m off. Mwah, bye!","simple":"好，我先走啦，拜拜！","key":[["溜了","liū le","I’m off, very casual"],["拜拜","báibái","bye-bye"]],"chunks":[["OK溜了，","okay, I’m off"],["mua，","mwah"],["拜拜！","bye-bye!"]],"tip":"溜了 works as a quick casual sign-off. For a more neutral goodbye, try 我先走了，再见.","context":["“溜了”加上飞吻声，像跟熟悉的朋友道别。","Would this sign-off suit a close friend or a formal presentation?"]}],"parts":[["甜到掉牙","Sweet enough to lose a tooth","“牙齿都快掉了”是在形容什么？","What does the speaker mean about losing teeth?"],["一百元的预算","The shopping budget","换成欧元有多少钱？为什么没买蛋糕？","How many euros can the shopper spend? Why skip the cake?"],["猜猜家乡特产","Guess the local specialty","博主为什么让大家先猜一猜？","Why invite viewers to guess before revealing the answer?"],["什么值得买？","What’s worth buying?","同样要看价钱，芝士和巧克力的选择有什么不同？","How does the price affect the choice between cheese and chocolate?"],["拆开巧克力","Unwrapping the chocolate","博主拿什么来比巧克力的大小？","What does the shopper compare the size of the chocolate to?"],["童年的味道","A childhood favorite","除了味道，这款零食还让博主想到了什么？","What memory makes this snack special?"],["会晃的甜品","Wobbly jelly","博主用什么声音模仿果冻晃动？","Which sounds imitate the wobble of the jelly?"],["土豆球煮好了吗？","Cooking potato dumplings","看到什么就知道土豆球煮好了？","How can you tell when the dumpling is ready?"],["面包上的搭配","Bread and toppings","博主在猪油上又加了什么？","What does the speaker put on top of the spread?"],["什么都能配面包？","Anything on bread?","博主自问自答时，在哪儿换成了英语？","Where does the speaker switch to English to answer the question?"],["米布丁和结尾","Rice pudding and a sign-off","最后，博主请喜欢这条视频的人做什么？","What does the speaker ask viewers to do if they enjoyed the video?"]],"durations":{"f":[3.648,2.376,3.552,5.616,5.952,1.896,4.464,4.92,2.52,4.248,4.872,1.872,5.88,4.056,5.376,2.208,5.136,2.712,4.008,3.768,5.736,4.224,2.928,6.624,4.104,5.88,5.4,4.104,2.28,6.24,4.08,6.696,2.736,4.248,2.856,4.512,6.216,6.528,5.736,6.6,6.192,5.712,4.08,5.856,7.056,1.944,5.304,4.272,5.256,8.76,3.24,2.976],"m":[3.504,2.184,3.168,5.112,5.472,1.872,4.368,4.536,2.208,3.816,4.752,1.872,5.592,3.936,4.92,2.064,4.776,2.544,3.984,3.696,5.16,4.008,2.664,5.88,3.96,5.256,4.968,3.768,2.328,5.592,3.768,6.384,2.544,3.96,2.832,4.104,5.664,5.976,5.328,6.264,5.712,5.328,3.648,5.424,6.216,1.872,4.896,3.984,4.728,7.944,2.904,2.952]},"cuts":{"f":{"11":2.74,"14":2.24,"40":1.95,"45":3.51},"m":{"11":2.67,"14":2.19,"40":1.91,"45":3.19}}}};
function makeSentenceGuide(raw,pages,notes,durations,parts,cuts){
  'use strict';
  const bySource=Object.create(null),byText=new Map(),rawLengths={f:[],m:[]};
  const collect=(src,k)=>[...new Set(src.map(l=>l[k]).filter(Boolean))].join(' · ');
  const rows=notes.map((note,i)=>{
    const first=note.n,second=!!(i&&notes[i-1].n===first);
    const split=second||!!(notes[i+1]&&notes[i+1].n===first);
    const last=split?first:notes[i+1]?notes[i+1].n-1:raw.length;
    const group=raw.slice(first-1,last);
    const L=Object.assign({},group[0],note,{idx:i+1,n:second?first+0.5:first,first,last,split,second,
      parts:group.map(x=>x.zh),act:collect(group,'act'),acte:collect(group,'acte'),orig:collect(group,'orig')});
    if(second)bySource[L.n]=L;
    else group.forEach(l=>{bySource[l.n]=L;});
    byText.set(L.zh,L);
    for(const v of ['f','m']){
      const span=group.reduce((t,l)=>t+durations[v][l.n-1],0);
      const cut=split?cuts[v][first]:0;
      rawLengths[v].push(split?(second?span-cut:cut):span);
    }
    return L;
  });
  const at=(n,term)=>{
    const a=bySource[n],b=Number.isInteger(n)&&bySource[n+0.5];
    return b&&term&&!a.zh.includes(term)&&b.zh.includes(term)?b:a;
  };
  const ranges=pages.map(([a,b])=>[at(a).idx,(at(b+0.5)||at(b)).idx]);
  const pageOf=idx=>ranges.findIndex(([start,end])=>idx>=start&&idx<=end);
  function parse(text){
    try{return WatchTimings.parse(text,rows);}
    catch(e){
      if(!/Expected .* cues/.test(e.message))throw e;
      try{
        const original=WatchTimings.parse(text,raw);
        return rows.map(l=>{
          const a=original[l.first-1][0],b=original[l.last-1][1];
          if(!l.split)return [a,b];
          // The old clip has no internal cue. Give both sentences a share of its time.
          const boundary=a+(b-a)*cuts.f[l.first]/durations.f[l.first-1];
          return l.second?[boundary,b]:[a,boundary];
        });
      }catch(err){
        if(!/Expected .* cues/.test(err.message))throw err;
        throw Error('请导入 '+rows.length+' 句的学生版字幕，或原来的 '+raw.length+' 条字幕。 '+e.message.split('。')[0]+'。');
      }
    }
  }
  // Decode only clips which belong together. Remove excess silence at the join,
  // retaining a short breath and both ends of the spoken sentence.
  const joined=new Map();
  function rawClip(text,v){
    if(location.protocol!=='file:')return packedPronunciation(text,v);
    return Promise.resolve(window.lessonAudioReady).then(()=>{
      const clips=window.WATCH_LOCAL_AUDIO&&WATCH_LOCAL_AUDIO[v];
      if(!clips||!Object.prototype.hasOwnProperty.call(clips,text))throw Error('Missing bundled voice');
      return clips[text];
    });
  }
  function wav(chunks,sr){
    const length=chunks.reduce((sum,c)=>sum+c.length,0);
    const buf=new ArrayBuffer(44+2*length),d=new DataView(buf);
    const str=(p,s)=>{for(let i=0;i<s.length;i++)d.setUint8(p+i,s.charCodeAt(i));};
    const u32=(p,x)=>d.setUint32(p,x,true),u16=(p,x)=>d.setUint16(p,x,true);
    str(0,'RIFF');u32(4,36+length*2);str(8,'WAVEfmt ');u32(16,16);
    u16(20,1);u16(22,1);u32(24,sr);u32(28,sr*2);u16(32,2);u16(34,16);
    str(36,'data');u32(40,length*2);
    let p=44;
    for(const chunk of chunks)for(const f of chunk){
      d.setInt16(p,Math.round(32767*Math.max(-1,Math.min(1,f))),true);p+=2;
    }
    return URL.createObjectURL(new Blob([buf],{type:'audio/wav'}));
  }
  async function stitch(L,v){
    const urls=await Promise.all(L.parts.map(t=>rawClip(t,v)));
    const Offline=window.OfflineAudioContext||window.webkitOfflineAudioContext;
    const sr=24000,ctx=new Offline(1,1,sr);
    const pieces=await Promise.all(urls.map(async (u,i)=>{
      const bytes=await (await fetch(u)).arrayBuffer();
      const buf=await new Promise((ok,fail)=>ctx.decodeAudioData(bytes,ok,fail));
      const samples=buf.getChannelData(0);
      if(L.split){
        const stop=Math.round(cuts[v][L.first]*sr);
        if(stop<=0||stop>=samples.length)throw Error('Invalid clip boundary');
        return L.second?samples.slice(stop):samples.slice(0,stop);
      }
      let a=0,b=samples.length;
      if(i>0)while(a<b&&Math.abs(samples[a])<0.003)a++;
      if(i+1<urls.length)while(b>a&&Math.abs(samples[b-1])<0.003)b--;
      return samples.slice(Math.max(0,a-720),Math.min(samples.length,b+1440));
    }));
    rawLengths[v][L.idx-1]=pieces.reduce((t,p)=>t+p.length/sr,0);
    return wav(pieces,sr);
  }
  function clip(text,v){
    const L=byText.get(text);
    if(!L||(!L.split&&L.parts.length===1))return rawClip(L?L.parts[0]:text,v);
    const k=v+L.n;
    if(!joined.has(k))joined.set(k,stitch(L,v).catch(err=>{joined.delete(k);throw err;}));
    return joined.get(k);
  }
  return {rows,at,ranges,parts,rawCount:raw.length,pageOf,parse,clip,byText,lengths:rawLengths};
}
var SentenceGuide=makeSentenceGuide(SCRIPT,RD_PAGES,WATCH_SENTENCES,WATCH_DURATIONS,WATCH_PARTS);
var sentenceBooks={1:SentenceGuide};
function guideFor(n){
  if(!sentenceBooks[n]){
    var source=COURSES[n],data=LISTEN_COURSES[n];
    sentenceBooks[n]=makeSentenceGuide(source.script,source.pages,data.notes,data.durations,data.parts,data.cuts);
  }
  return sentenceBooks[n];
}
function listeningState(n){
  // Preserve the original keys for video 1, including existing notes and saved words.
  if(n===1)return S;
  var byVideo=S.readAlong||(S.readAlong={});
  return byVideo[n]||(byVideo[n]={});
}

// All three videos share the same sentence player.
var Study = (function () {
  'use strict';
  const el = name => document.getElementById('vs-' + name);
  const box = el('dialog'), player = new Audio(), video = el('video'), sample = new Audio();
  let book=1,guide=SentenceGuide,rows=guide.rows;
  const state=()=>listeningState(book);
  const bookName=n=>'精讲视频'+'一二三'[n-1];
  function selectBook(n){
    if(book!==n){
      forgetVideo();stopSample();
      book=n;guide=guideFor(book);rows=guide.rows;
      terms=null;word=null;explained=null;current=1;part=0;playerLine=0;
    }
    const c=book===1?{title:'我的新形象有没有很惊艳？',creator:'铁蛋儿 Tyler'}:COURSES[book];
    label('book','Video '+book);
    label('book-name',bookName(book));label('book-title',c.title);label('author',c.creator);
    label('cue-help','导入 '+rows.length+' 条逐句字幕，或原来的 '+guide.rawCount+' 条字幕。'+
      (book===1?'':'旧字幕里的双句会按配音比例估算停顿。')+'也可以手动标记每句的起点。切换听读视频或刷新页面后需重新选择文件。');
    label('cue-en','Files stay on your device. Use '+rows.length+' sentence cues or the original '+guide.rawCount+' cues.'+
      (book===1?'':' Pauses within a shared cue are approximate.'));
  }
  const pages = () => guide.ranges;
  const line = n => rows[n-1];
  const pageOf = n => guide.pageOf(n);
  const pad = n => String(n).padStart(2, '0');
  const label = (name, value) => { el(name).textContent = value; };
  const pressed = (name, on) => el(name).setAttribute('aria-pressed', String(on));
  const rate = () => +el('speed').value;
  const action = (name, fn) => { el(name).onclick = fn; };
  const info = text => label('message', text);
  const playIcon = '<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>';
  const pauseIcon = '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zm8 0h4v16h-4z"/></svg>';
  let current = 1, part = 0, playerLine = 0, playing = false, looping = false, done = false;
  let translated = false, scenes = false, remember = true, word = null, focusBefore = null;
  let sentenceStop=true, direct=false;
  const localTranslations=new Set();
  let token = 0, sampleToken = 0, terms, keys, inVideo = false, url = '', times = null, marks = [], mediaVersion = 0;
  const synced = () => inVideo && !!times;
  const playingNow = () => inVideo ? !video.paused : playing;
  const tip = () => inVideo && !times ? '视频未对时 · 可手动标记每句起点' :
    (translated ? 'Tap a number to listen or a word for its meaning.' : '点序号听整句，点词语查词。');
  function initTerms() {
    if (terms) return;
    terms = Object.create(null);
    (book===1?C1.L1_WORDS:COURSES[book].words).forEach(([w, py, en]) => { terms[w] = {w, py, en}; });
    if(book===1)Object.keys(WATCH_CONTEXT).forEach(w => {
      const note = WATCH_CONTEXT[w], basic = terms[w] || {};
      terms[w] = {w, py:note.py, en:basic.en || note.en, note};
    });
    keys = Object.keys(terms).sort((a,b) => b.length - a.length);
  }
  function words(text,L) {
    let result = '', rest = '';
    const emphasis=new Set(L.key.slice(0,2).map(x=>x[0]));
    const button = (w, strong) => '<button type="button" class="vs-word'+(strong?' vs-key':'')+'" data-term="'+esc(w)+'">'+esc(w)+'</button>';
    function flush() {
      if (!rest) return;
      result += segText(rest).map(v => typeof v==='string' ? esc(v) : button(v.w,false)).join('');
      rest = '';
    }
    const all=[...new Set([...keys,...L.key.map(item=>item[0])])].sort((a,b)=>b.length-a.length);
    for(let i=0;i<text.length;) {
      const match = all.find(w => text.startsWith(w,i));
      if(match){ flush(); result+=button(match,emphasis.delete(match)); i+=match.length; }
      else rest+=text[i++];
    }
    flush();
    // Keep a short, tappable word with any punctuation that follows it.
    return result.replace(/(<button [^>]+>[^<]{1,7}<\/button>)([，。！？：、…）》”]+)/g,'<span class="vs-unit">$1$2</span>');
  }
  function row(L) {
    const desc = L.sp==='花字' ? '屏幕花字 · On-screen text' :
      esc(L.sp)+(translated&&L.spe?' · '+esc(L.spe):'')+((L.orig||(book===1&&L.n===49))?' · 原片英语':'');
    const en=translated!==localTranslations.has(L.n);
    const marked=state().lineMarks&&state().lineMarks[L.n],noted=state().lineNotes&&state().lineNotes[L.n];
    return '<article class="vs-line'+(marked?' vs-marked':'')+'" data-line="'+L.idx+'"><button type="button" class="vs-num" aria-label="播放第 '+L.idx+' 句 Play line '+L.idx+'">'+pad(L.idx)+'</button>'+
      '<div class="vs-text"><div class="vs-by"><small>'+desc+'</small><button type="button" data-action="explain" class="vs-quick">讲解 <span>Explain</span></button></div><div class="vs-zh">'+words(L.zh,L)+'</div>'+
      (L.orig&&en&&L.orig!==L.en?'<p class="vs-orig">原声原文 · '+esc(L.orig)+'</p>':'')+
      (en&&L.en?'<p class="vs-en" lang="en">'+esc(L.en)+'</p>':'')+
      (scenes&&L.act?'<p class="vs-act">'+esc(L.act)+(translated&&L.acte?' · '+esc(L.acte):'')+'</p>':'')+
      (noted?'<button type="button" data-action="note" class="vs-my-note">✎ '+esc(noted)+'</button>':'')+
      ((typeof shOK==='function'&&shOK()&&book===COURSE)?'<button class="vs-shadow" id="sh-'+L.n+'" aria-label="录音跟读 Record yourself" type="button" data-shadow>🎤 跟读</button><div id="shb-'+L.n+'"></div>':'')+
      '<div class="vs-tools"><button type="button" data-action="replay">↻ 重听 <span>Replay</span></button>'+
      '<button type="button" data-action="translate" aria-pressed="'+en+'">'+(en?'收起':'翻译')+' <span>EN</span></button>'+
      '<button type="button" data-action="more" aria-expanded="false">更多 ···</button></div>'+
      '<div class="vs-extra" hidden><button type="button" data-action="copy">复制 Copy</button>'+
      '<button type="button" data-action="mark" aria-pressed="'+!!marked+'">'+(marked?'取消划线':'划线')+' Mark</button>'+
      '<button type="button" data-action="note">'+(noted?'改笔记':'笔记')+' Note</button></div></div></article>';
  }
  function keepVisible(parent,child) {
    if (!child || !parent.clientHeight) return;
    const a=child.getBoundingClientRect(), b=parent.getBoundingClientRect();
    if(a.top < b.top || a.bottom > b.bottom) parent.scrollTop+=a.top-b.top-Math.max(0,(b.height-a.height)*0.35);
  }
  function markLine() {
    el('lines').querySelectorAll('.vs-line').forEach(function(r){
      const active = +r.dataset.line===current;
      r.classList.toggle('vs-active',active);
      if(active) r.setAttribute('aria-current','true');
      else {r.removeAttribute('aria-current');const menu=r.querySelector('.vs-extra');if(menu)menu.hidden=true;const more=r.querySelector('[data-action="more"]');if(more)more.setAttribute('aria-expanded','false');}
    });
    keepVisible(el('lines'),el('lines').querySelector('.vs-active'));
    el('before').disabled = current===1 || (inVideo&&!times);
    el('after').disabled = current===rows.length || (inVideo&&!times);
    const [a,b]=pages()[part];
    label('kind', (inVideo?'本地视频':'合成朗读')+' · '+(current-a+1)+'/'+(b-a+1));
    el('progress').innerHTML = Array.from({length:b-a+1},(_,i)=>'<i class="'+(a+i<current?'past':a+i===current?'now':'')+'"></i>').join('');
  }
  function paint() {
    const p = guide.parts[part], bounds = pages()[part];
    el('part').innerHTML=guide.parts.map((v,i)=>'<option value="'+i+'">'+pad(i+1)+' / '+guide.parts.length+'　'+esc(v[0])+(translated?' · '+esc(v[1]):'')+'</option>').join('');
    el('part').value=String(part);
    el('prev').disabled=part===0;
    el('next').disabled=part===pages().length-1;
    el('focus').innerHTML=esc(p[2])+(translated?'<p>'+esc(p[3])+'</p>':'');
    el('chapters').innerHTML=guide.parts.map((v,i)=>'<button type="button" data-chapter="'+i+'" aria-current="'+(i===part)+'"><b>'+pad(i+1)+'</b><span>'+esc(v[0])+(translated?'<small>'+esc(v[1])+'</small>':'')+'</span></button>').join('');
    keepVisible(el('chapters'),el('chapters').querySelector('[aria-current=true]'));
    el('lines').innerHTML=rows.slice(bounds[0]-1,bounds[1]).map(row).join('')+
       '<div class="vs-tail"><button type="button" data-replay>↺ 从段首听</button>'+
       (remember?'<button type="button" data-quiz>本段小测</button>':'')+
       (part<pages().length-1?'<button type="button" data-forward>下一段 →</button>':remember?'':'<button type="button" data-finish>返回</button>')+'</div>';
    pressed('trans',translated); pressed('scenes',scenes); pressed('loop',looping);
    el('loop').disabled=inVideo&&!times;
    el('step').disabled=inVideo&&!times;
    pressed('step',sentenceStop&&!looping&&(!inVideo||!!times));
    el('chapters').hidden=inVideo; el('movie').hidden=!inVideo;
    box.classList.toggle('vs-filming',inVideo);
    el('markers').hidden=!!times;
    label('media',inVideo?'视频设置':'本地视频');
    markLine(); controls();
  }
  function highlight(n) {
    if(!line(n))return;
    current=n;
    const p=pageOf(n);
    if(p!==part){part=p;paint();}else markLine();
  }
  function controls(){
    let on=playingNow();
    el('play').innerHTML=on?pauseIcon:playIcon;
    const next=done&&sentenceStop&&current<rows.length&&!on;
    el('play').classList.toggle('rw-next',next);
    if(next)el('play').innerHTML+='<span>下一句<small>Next</small></span>';
    el('play').setAttribute('aria-label',on?'暂停 Pause':done&&sentenceStop&&current<rows.length?'播放下一句 Play next sentence':done?'重听 Replay':'播放 Play');
    el('play').title=el('play').getAttribute('aria-label');
  }
  function persist() {
    if(!remember)return;
    state().listenProgress=line(current).n;
    if(book===COURSE)S.rdPage=part;
    save();resumeLabel();
  }
  function resumeLabel(){
    const g=guideFor(COURSE),L=g.at(+listeningState(COURSE).listenProgress);
    const p=typeof rdPage==='number'&&g.ranges[rdPage]?rdPage:0;
    label('resume',L?'继续第 '+(g.pageOf(L.idx)+1)+' 段 · 第 '+L.idx+' 句 · 合成朗读':
      (p?'从第 '+(p+1)+' 段开始':g.parts.length+' 段 · '+g.rows.length+' 句')+' · 逐句暂停');
  }
  function pause() {
    ++token; playing=false; player.pause(); video.pause(); controls();
  }
  function finish(){
    done=true; pause();
    info(sentenceStop&&(!inVideo||times)?(current===rows.length?'已听完 · 点序号重听':'本句结束 · 选重听或下一句 · Replay or next'):(part===pages().length-1?'已听完最后一段 · Replay or return':'本段结束 · 重听本段或进入下一段'));
    persist();
  }
  function clip(text) {
    return guide.clip(text,VOICE);
  }
  async function playAudio(n,offset) {
    const request=++token;
    player.pause(); playing=true; done=false; controls(); info(tip());
    try {
      if(playerLine!==n || player.ended || player.error) {
        playerLine=0;
        const src=await clip(line(n).zh);
        if(request!==token)return;
        player.src=src; playerLine=n;
      }
      if(offset!=null)player.currentTime=offset;
      player.playbackRate=rate();
      await player.play();
      if(request!==token)return;
      if(Number.isFinite(player.duration))guide.lengths[VOICE][n-1]=player.duration;
      const next=line(n+1);
      if(next&&!looping&&n<pages()[part][1])clip(next.zh).catch(()=>{});
    } catch(e) {
      if(request!==token)return;
      playing=false; controls();
      info(e.name==='NotAllowedError'?'请再点一次播放 · Tap play to continue':'配音未能加载，请检查音频文件后重试。 Audio unavailable.');
    }
  }
  player.onended=function(){
    if(!playing||inVideo||!box.open||playerLine!==current||!player.ended)return;
    if(looping) playAudio(current,0);
    else if(sentenceStop||current===pages()[part][1]) finish();
    else jump(current+1,true);
  };
  function playMovie(){
    done=false; info(tip()); video.playbackRate=rate();
    video.play().catch(e=>{if(e.name!=='AbortError'&&inVideo)info('无法播放，请在视频画面上点播放或换一个文件。');});
  }
  function jump(n,start,offset){
    if(!line(n))return;
    pause(); done=false; highlight(n); info(tip());
    if(inVideo){
      if(!times){info('还没有时间轴，请先导入字幕或手动标记。');return;}
      video.currentTime=times[n-1][0]+(offset||0);
      if(start)playMovie();
    }else{
      playerLine=0;
      if(start)playAudio(n,offset||0);
    }
  }
  action('play',()=>{
    if(playingNow()){pause();persist();return;}
    if(done&&(!inVideo||times))jump(sentenceStop?Math.min(current+1,rows.length):pages()[part][0],true);
    else if(inVideo)playMovie();
    else playAudio(current);
  });
  action('before',()=>jump(current-1,true));
  action('after',()=>jump(current+1,true));
  action('rewind',()=>{
    if(inVideo){video.currentTime=Math.max(0,video.currentTime-5);playMovie();return;}
    let n=current, t=(playerLine===current?player.currentTime:0)-5;
    while(t<0&&n>1){--n;t+=guide.lengths[VOICE][n-1];}
    jump(n,true,Math.max(0,t));
  });
  action('step',()=>{
    sentenceStop=looping||!sentenceStop; looping=false;
    pressed('step',sentenceStop);pressed('loop',false);
    info(sentenceStop?'逐句停 · Pause after each sentence':'本段连播 · Play through this part');
    controls();
  });
  action('loop',()=>{
    looping=!looping;pressed('loop',looping);
    pressed('step',!looping&&sentenceStop);
    if(done){done=false;playerLine=0;controls();}
    info(looping?'单句循环 · Repeat this line':sentenceStop?'逐句停 · Pause after each sentence':'本段连播 · Play through this part');
    if(looping&&synced()&&(video.currentTime>=times[current-1][1]||video.currentTime<times[current-1][0]))video.currentTime=times[current-1][0];
  });
  el('speed').onchange=()=>{video.playbackRate=player.playbackRate=rate();};
  action('trans',()=>{localTranslations.clear();translated=!translated;paint();info(tip());});
  action('scenes',()=>{scenes=!scenes;paint();info(scenes?'有画面信息的句子会显示提示。 Scene notes are on.':tip());});
  function choose(p){if(pages()[p])jump(pages()[p][0],false);}
  action('prev',()=>choose(part-1)); action('next',()=>choose(part+1));
  el('part').onchange=e=>choose(+e.target.value);
  action('chapters',e=>{const b=e.target.closest('[data-chapter]');if(b)choose(+b.dataset.chapter);});
  action('lines',e=>{
    const target=e.target;
    if(target.closest('[data-shadow]')){
      pause();stopSample();shRec(line(+target.closest('[data-line]').dataset.line).n);return;
    }
    if(target.closest('.sh-row'))return;
    if(target.closest('[data-replay]'))return jump(pages()[part][0],true);
    if(target.closest('[data-forward]'))return jump(pages()[part+1][0],true);
    if(target.closest('[data-quiz]')){close();rdCheck();return;}
    if(target.closest('[data-finish]'))return close();
    const r=target.closest('[data-line]');
    if(!r)return;
    const n=+r.dataset.line,w=target.closest('[data-term]');
    const tool=target.closest('[data-action]');
    if(tool)lineTool(tool.dataset.action,n);
    else if(w)showWord(w.dataset.term,n);
    else jump(n,true);
  });
  // Keep all vocabulary actions inside the native dialog on mobile.
  function stopSample(){
    ++sampleToken;sample.pause();
    if(window.speechSynthesis)window.speechSynthesis.cancel();
  }
  function sheet(name,title){
    pause(); focusBefore=document.activeElement;
    for(const s of ['files','term','analysis','notes'])el(s).hidden=name!==s;
    label('sheet-title',title);
    el('main').inert=true;el('overlay').hidden=false;el('sheet').scrollTop=0;
    el('dismiss').focus({preventScroll:true});
  }
  function dismiss(){
    stopSample();el('overlay').hidden=true;el('main').inert=false;
    if(focusBefore&&focusBefore.isConnected)focusBefore.focus({preventScroll:true});
    else el('back').focus({preventScroll:true});
    focusBefore=null;
    if(direct){direct=false;close();}
  }
  action('dismiss',dismiss);
  action('overlay',e=>{if(e.target===el('overlay'))dismiss();});
  function saveLabel(){
    const yes=vocabSaved().includes(word.w);
    label('save',yes?'★ 已收藏 · Saved':'☆ 加入生词本 · Save');pressed('save',yes);
  }
  function showWord(w,n){
    const E=line(n).key.find(entry=>entry[0]===w);
    const entry=E?{w,py:E[1],en:E[2],note:book===1?WATCH_CONTEXT[w]:undefined}:terms[w]||getEntry(w);
    if(!entry)return;
    word=Object.assign({n},entry);
    const L=line(n),note=word.note;
    sheet('term',w);label('pinyin',word.py||'');
    label('definition',word.en||'');label('original',L.zh);label('translation',L.en||'');
    el('note').innerHTML=note?'<p>'+esc(note.zh)+'</p>'+(note.en===word.en?'':'<p lang="en">'+esc(note.en)+'</p>'):'';
    el('sample').hidden=!note;
    el('sample').innerHTML=note?'<small>试着说 · Try it</small><p>'+esc(note.example)+'</p><p lang="en">'+esc(note.translation)+'</p>':'';
    label('tip','');saveLabel();
  }
  function toggleWord(item){
    const w=item.w, list=vocabSaved(), i=list.indexOf(w);
    if(i>=0){
      list.splice(i,1); if(S.listenSources)delete S.listenSources[w];
    }else{
      addMyWord(w,item.py,item.en,bookName(book),true);
      S.listenSources=S.listenSources||{};S.listenSources[w]=book===1?line(item.n).n:{book,n:line(item.n).n};
      if(S.learnedW)S.learnedW=S.learnedW.filter(x=>x!==w);
    }
    save();return i<0;
  }
  action('save',()=>{
    label('tip',toggleWord(word)?'已保存，去「我的生词」可以重听这句。 Saved with the line.':'已从生词本移除。 Removed from My words.');
    saveLabel();
  });
  async function listenWord(text,target='tip'){
    stopSample(); const t=sampleToken;
    label(target,'');
    try{
      const src=await clip(text);
      if(t!==sampleToken)return;
      sample.src=src;sample.playbackRate=rate();await sample.play();
    }catch(e){
      if(t!==sampleToken)return;
      if(window.speechSynthesis&&window.SpeechSynthesisUtterance){
        label(target,'设备朗读 · Device voice');
        const u=new SpeechSynthesisUtterance(text);u.lang='zh-CN';u.rate=rate();
        u.onerror=()=>{if(t===sampleToken) label(target,'暂时无法朗读，请重试。 Audio unavailable.');};
        window.speechSynthesis.speak(u);
      }else label(target,'暂时无法朗读，请重试。 Audio unavailable.');
    }
  }
  action('say',()=>listenWord(word.w));
  action('again',()=>listenWord(line(word.n).zh));
  function origin(w){
    const saved=S.listenSources&&S.listenSources[w];
    if(!saved||!C1)return null;
    const id=typeof saved==='object'?saved.book:1;
    if(![1,2,3].includes(id))return null;
    const L=guideFor(id).at(Number(id===1?saved:saved.n));
    return L&&L.zh.includes(w)?{id,L}:null;
  }
  function source(w) {
    const o=origin(w);
    return o?'<button class="vs-source" type="button" onclick="Study.open('+o.L.n+',true,'+o.id+')">▶ '+bookName(o.id)+' · 第 '+o.L.idx+' 句　'+esc(o.L.zh)+'</button>':'';
  }
  function savedEntry(w){
    const o=origin(w),original=getEntry(w);
    if(!o)return original;
    const entry=o.L.key.find(a=>a[0]===w);
    if(entry)return {w,py:entry[1],en:entry[2]};
    const basic=(o.id===1?C1.L1_WORDS:COURSES[o.id].words).find(a=>a[0]===w);
    if(basic)return {w,py:basic[1],en:basic[2]};
    if(o.id===1&&WATCH_CONTEXT[w])return Object.assign({w},WATCH_CONTEXT[w]);
    return original;
  }
  function deck(items){
    return vocabSaved().map(w=>{
      const existing=items.find(x=>x.zh===w),o=origin(w);
      if(!existing||!o)return existing;
      const entry=savedEntry(w)||existing;
      return Object.assign({},existing,{line:0,ex:{zh:o.L.zh,en:o.L.en,plain:1},py:entry.py,en:entry.en});
    }).filter(Boolean);
  }

  // Sentence tools act on the model row, never a fragment or translated DOM text.
  let activeNote=0, explained=null;
  const tabs=['easy','keywords','structure','context'];
  function lineTool(actionName,n){
    const L=line(n);
    pause();
    if(n!==current&&(!inVideo||times))jump(n,false);
    if(actionName==='replay'){jump(n,true);return;}
    if(actionName==='more'){
      const row=el('lines').querySelector('.vs-active'),menu=row.querySelector('.vs-extra');
      menu.hidden=!menu.hidden;row.querySelector('[data-action="more"]').setAttribute('aria-expanded',String(!menu.hidden));keepVisible(el('lines'),row);return;
    }
    if(actionName==='copy'){
      const fallback=()=>{
        if(!box.open)return;
        const field=document.createElement('textarea');
        field.value=L.zh;field.style.cssText='position:absolute;top:0;left:0;opacity:0';
        box.appendChild(field);field.select();
        let ok=false;
        try{ok=document.execCommand('copy');}catch(e){}
        field.remove();
        if(!ok){
          const lineEl=el('lines').querySelector('[data-line="'+n+'"] .vs-zh');
          if(lineEl){const range=document.createRange(),sel=window.getSelection();range.selectNodeContents(lineEl);sel.removeAllRanges();sel.addRange(range);}
        }
        info(ok?'已复制 · Copied':'已选中原句，请长按复制。 Select Copy.');
      };
      if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(L.zh).then(()=>info('已复制 · Copied'),fallback);
      else fallback();
      return;
    }
    if(actionName==='explain'){showGuide(L);return;}
    if(actionName==='note'){
      activeNote=L.n; sheet('notes','我的笔记 · My notes');
      label('noted-line',L.zh);el('textarea').value=(state().lineNotes||{})[L.n]||'';
      el('textarea').focus();return;
    }
    if(actionName==='mark'){
      const flags=state().lineMarks||(state().lineMarks={});
      if(flags[L.n])delete flags[L.n];else flags[L.n]=true;
      save();paint();info(flags[L.n]?'已划线 · Highlighted':'已取消划线 · Highlight removed');
    }
    if(actionName==='translate'){
      if(localTranslations.has(L.n))localTranslations.delete(L.n);
      else localTranslations.add(L.n);
      paint();
    }
  }
  action('note-cancel',dismiss);
  action('note-save',()=>{
    const txt=el('textarea').value.trim(),notes=state().lineNotes||(state().lineNotes={});
    if(txt)notes[activeNote]=txt;else delete notes[activeNote];
    save();dismiss();paint();info(txt?'笔记已保存在本机 · Saved on this device':'已清空笔记 · Note cleared');
  });
// Guided prompts follow the scene, with tailored notes for especially sensitive turns.
function sentenceContext(L){
 if(L.context)return L.context;
 const lineNotes={
 2:['“老内”是铁蛋把“老外”倒过来开的玩笑，暗示自己在中国生活了很久。','How would you introduce yourself to a new class without using this inside joke?'],
 4:['博主引用留言来接观众的话。“太溜了”是网友对他口语的夸奖。','Praise one specific skill in a comment. Try 你这……也太溜了吧！'],
 9:['这是博主转述的玩笑。发色和口音都不能决定一个人的身份。','How could you compliment his accent without making assumptions about nationality?'],
 12:['说“骗没骗我”是在跟粉丝逗趣，也请大家看下去找答案。','Make this gentler for a new audience. Try 看看大家说得准不准。'],
 27:['“辛苦了”承认对方付出的时间和精力。后面的称呼让语气更亲近。','How would you thank a classmate who helped you film?'],
 29:['夫妻之间把帮忙说成有偿工作，用小问题开了个玩笑。','Would this sound like a joke if a stranger asked? What would change your reading?'],
 32:['这里是博主拿自己和妻子的相处方式开玩笑。给别人贴“妻管严”的标签可能让人不舒服。','How might you comment on their playful exchange without labeling either partner?'],
 58:['家人已经认出对方，却故意问“你谁啊你”。换成对陌生人说，容易让人觉得被质问。','To ask politely, try 请问，您是哪位？ What makes the original sound playful here?'],
 73:['先问路，是在试探对方能否认出自己。称呼和说话方式也是伪装的一部分。','Try starting with 不好意思，请问…… instead. What happens to the tone?'],
 89:['“伪装失败”是给观众看的花字。四个字就交代了结果，也把失败变成了笑点。','Can you give your own challenge a short, playful closing caption?']
 };
 const scenes=[
 [3,'开场直接和镜头前的观众打招呼，接着介绍自己。','Give viewers one detail about yourself that makes them curious.'],
 [10,'博主在模仿或转述留言。请分清谁在提问，谁在引用。','Which question would feel too personal to ask a new acquaintance?'],
 [14,'这几句把网友的意见变成一项挑战，还让帮手加入了视频。','Invite a friend to help. How would you introduce that friend to viewers?'],
 [21,'夫妻一边操作一边说话。留意简短回答和反复感叹怎样表达感受。','Which words would you stress if the dye felt surprisingly cold?'],
 [26,'两人对着新发型做评价，听听对方怎样表示认同。','Give a friend a compliment about one change you notice.'],
 [35,'听听夫妻怎样用玩笑回应对方。亲密关系让直接的提问有了不同的语气。','Imagine the same exchange with a new coworker. What would you rephrase?'],
 [44,'一人帮另一人戴隐形眼镜，说话时动作很忙，短句特别多。','Give the same direction more gently. Try 麻烦你……一下。'],
 [52,'快要变装完成时，惊叹、催促和重复让节奏加快。','Which reaction could you show with your face instead of a word?'],
 [60,'孩子们的反应是对挑战的第一次检验。注意称呼里透露的信息。','What gives away whether the children recognize him?'],
 [69,'家人之间可以直接说自己的偏好。对不熟的人评价外表时要多考虑对方感受。','How could you express a preference kindly? Try 我还是更喜欢……'],
 [80,'博主装作陌生人打听消息。留意对方什么时候开始怀疑他的身份。','Would you address a stranger this way? Offer a gentler opening.'],
 [89,'家人一起评价这次变装，最后的字幕替观众点出结果。','Which detail would you pick up on in your own reply?']
 ];
 return lineNotes[L.n]||scenes.find(a=>L.n<=a[0]).slice(1);
}
  function showGuide(L){
    explained=L;sheet('analysis','逐句讲解 · Sentence guide');
    label('caption','第 '+L.idx+' 句 · '+L.sp+(L.orig||(book===1&&L.n===49)?' · 原片英语':''));
    label('quote',L.zh);label('feedback','');
    pickTab('easy');
  }
  function explain(n){
    if(!box.open){open(n,false,COURSE,true);if(!box.open)return;}
    const L=guide.at(n);if(L)showGuide(L);
  }
  function pickTab(name){
    const L=explained;
    if(!L)return;
    tabs.forEach(k=>{
      el(k).setAttribute('aria-selected',String(k===name));
      el(k).tabIndex=k===name?0:-1;
    });
    el('detail').setAttribute('aria-labelledby','vs-'+name);
    let html='';
    if(name==='easy'){
      html='<div class="vs-simple"><b>简单说 · In simpler Chinese</b><p>'+esc(L.simple)+'</p></div>'+
        '<div class="vs-meaning"><b>句意 · In English</b><p lang="en">'+esc(L.en)+'</p></div>';
      if(L.act)html+='<div class="vs-scene"><b>看画面 · Scene</b><p>'+esc(L.act)+'</p>'+(L.acte?'<p lang="en">'+esc(L.acte)+'</p>':'')+'</div>';
    }else if(name==='context'){
      const prompt=sentenceContext(L);
      html='<div class="vs-simple"><b>这句话在做什么 · In context</b><p>'+esc(prompt[0])+'</p></div><div class="vs-meaning"><b>换你来说 · Your turn</b><p lang="en">'+esc(prompt[1])+'</p></div>';
    }else if(name==='keywords'){
      html=L.key.map(([w,py,en],i)=>{
        const saved=vocabSaved().includes(w);
        return '<div class="vs-lex"><div><b>'+esc(w)+'</b>'+(py?'<span>'+esc(py)+'</span>':'')+'<p lang="en">'+esc(en)+'</p></div>'+
          (py?'<button type="button" data-pronounce="'+i+'" aria-label="听发音 Listen to '+esc(w)+'">▷</button>'+
          '<button type="button" data-bookmark="'+i+'" aria-pressed="'+saved+'" aria-label="收藏 Save '+esc(w)+'">'+(saved?'★':'☆')+'</button>':'')+'</div>';
      }).join('');
    }else{
      html='<div class="vs-phrases">'+L.chunks.map(([zh,en])=>'<div><b>'+esc(zh)+'</b><span lang="en">'+esc(en)+'</span></div>').join('')+
        '</div><div class="vs-structure-tip"><b>怎么理解 · How it works</b><p lang="en">'+esc(L.tip)+'</p></div>';
    }
    el('detail').innerHTML=html;el('detail').scrollTop=0;
    label('feedback','');
  }
  tabs.forEach((name,i)=>{
    action(name,()=>pickTab(name));
    el(name).onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
      e.preventDefault();
      const k=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length;
      pickTab(tabs[k]);el(tabs[k]).focus();
    };
  });
  action('hear',()=>listenWord(explained.zh,'feedback'));
  action('detail',e=>{
    const speakButton=e.target.closest('[data-pronounce]'),saveButton=e.target.closest('[data-bookmark]');
    if(speakButton)listenWord(explained.key[+speakButton.dataset.pronounce][0],'feedback');
    if(!saveButton)return;
    const [w,py,en]=explained.key[+saveButton.dataset.bookmark];
    const saved=toggleWord({w,py,en,n:explained.idx});
    saveButton.setAttribute('aria-pressed',String(saved));saveButton.textContent=saved?'★':'☆';
    label('feedback',saved?'已收藏原词和例句 · Saved with this sentence':'已从生词本移除 · Removed');
  });


  // Local media stays in this tab. Never infer the film's timing from synthesized speech.
  function fileState(message){
    el('use-video').hidden=!url; el('remove').hidden=!url&&!times;
    label('use-video',times?'播放同步视频':'看视频 / 手动标记');
    el('export').hidden=!times;
    label('info',message||((url?'已选择视频':'尚未选择视频')+' · '+(times?rows.length+' 句已对时':marks.length?'已标记 '+marks.length+' 句':'未导入时间轴')));
  }
  function markerInfo(){
    const L=line(marks.length+1);
    el('undo').disabled=!marks.length;
    label('mark-info',L?'第 '+L.idx+' 句开始时点标记「'+L.zh+'」':'时间轴已完成');
    label('mark','标记第 '+(marks.length+1)+' 句');
  }
  function media(audioOnly){
    pause();done=false;playerLine=0;
    inVideo=!!url&&!audioOnly;
    if(!el('overlay').hidden)dismiss();
    if(inVideo){
      if(times)video.currentTime=times[current-1][0];
      else markerInfo();
    }
    paint();info(tip());
  }
  function forgetVideo(){
    pause();++mediaVersion;
    if(url){video.removeAttribute('src');video.load();URL.revokeObjectURL(url);}
    url='';marks=[];inVideo=false;times=null;
    el('mp4').value='';el('srt').value='';
  }
  function validateDuration(cues){
    if(url && Number.isFinite(video.duration) && cues[cues.length-1][1]>video.duration+0.25)
      throw Error('字幕超出视频长度，请检查是否为同一版本。 Captions extend beyond this video.');
  }
  action('media',()=>{sheet('files','选择播放方式 · Media');fileState();});
  action('use-audio',()=>media(true));
  action('use-video',()=>media(false));
  action('remove',()=>{forgetVideo();media(true);});
  el('mp4').onchange=function(){
    const f=this.files[0];if(!f)return;
    const initial=url?null:times;
    forgetVideo();times=initial;
    url=URL.createObjectURL(f);video.src=url;fileState('正在读取视频…');
  };
  video.onloadedmetadata=()=>{
    if(!url)return;
    try{if(times)validateDuration(times);}
    catch(e){times=null;fileState(e.message);return;}
    fileState();
    if(times&&box.open&&!el('overlay').hidden&&!el('files').hidden)media(false);
  };
  video.onerror=()=>{
    if(!url)return;
    forgetVideo();paint();fileState('视频无法读取，请换用浏览器支持的 MP4。');
    info('视频无法读取，已切回合成朗读。');
  };
  el('srt').onchange=async function(){
    const f=this.files[0];if(!f)return;
    const version=++mediaVersion;
    this.value='';
    try{
      if(f.size>2*1024*1024)throw Error('请选择小于 2 MB 的 SRT 或 VTT 字幕文件。');
      const text=await f.text();
      if(version!==mediaVersion||!box.open)return;
      const cues=guide.parse(text);validateDuration(cues);
      times=cues;marks=[];fileState();
      if(url&&video.readyState>=1&&!el('overlay').hidden&&!el('files').hidden)media(false);
    }catch(e){if(version===mediaVersion)fileState(e.message);}
  };
  action('mark',()=>{
    const t=video.currentTime;
    if(!Number.isFinite(video.duration)||t>=video.duration-0.001|| (marks.length && t<=marks[marks.length-1]+0.001)){
      info('请把视频移到下一句的开头，再标记。');return;
    }
    marks.push(t);
    if(marks.length===rows.length){
      times=marks.map((t,i)=>[t,marks[i+1]||video.duration]);pause();
      highlight(1);paint();video.currentTime=times[0][0];
      info('已完成。可在「视频设置」导出双语字幕。');
    }else{
      highlight(marks.length+1);markerInfo();info('已标记 '+marks.length+' / '+rows.length);
    }
  });
  action('undo',()=>{
    if(!marks.length)return;
    pause();video.currentTime=marks.pop();
    highlight(marks.length+1);markerInfo();info('已撤销上一个标记。');
  });
  action('export',()=>{
    if(!times)return;
    const file=new Blob([WatchTimings.vtt(times,rows)],{type:'text/vtt;charset=utf-8'});
    const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download='video-'+book+'-zh-en.vtt';
    document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  });
  function follow(seeking){
    if(!synced()||!box.open||video.seeking)return;
    const t=video.currentTime,range=times[current-1];
    if(!seeking&&!video.paused&&looping&&t>=range[1]){
      video.currentTime=range[0];return;
    }
    if(!seeking&&!video.paused&&(sentenceStop||current===pages()[part][1])&&t>=range[1]){
      finish();return;
    }
    let i=0;while(i+1<times.length && times[i+1][0]<=t)i++;
    if(i+1!==current)highlight(i+1);
  }
  let frame=0;
  function watchFrame(){
    frame=0;
    if(!box.open||!synced()||video.paused)return;
    follow(false);if(!video.paused)frame=requestAnimationFrame(watchFrame);
  }
  video.onplay=()=>{
    if(!box.open||!inVideo||!el('overlay').hidden){video.pause();return;}
    if(done&&synced()){
      const n=sentenceStop?Math.min(current+1,rows.length):pages()[part][0];
      highlight(n);video.currentTime=times[n-1][0];
    }
    done=false; controls();if(synced()&&!frame)watchFrame();
  };
  video.onpause=()=>{cancelAnimationFrame(frame);frame=0;controls();};
  video.onseeked=()=>{done=false;follow(true);};
  video.onended=()=>{
    if(synced()&&looping){video.currentTime=times[current-1][0];playMovie();}
    else finish();
  };
  function open(n,review,id=COURSE,explainOnly=false){
    if(!C1||box.open||![1,2,3].includes(id))return;
    selectBook(id);
    initTerms();shStop();++audTok;if(audCur)audCur.pause();
    closeVocab();if(typeof guideHide==='function')guideHide();
    const resume=guide.at(+n)||guide.at(+state().listenProgress);
    current=resume?resume.idx:(pages()[S.rdPage]||pages()[0])[0];
    part=pageOf(current);direct=explainOnly;remember=!review&&!direct&&book===COURSE;
    translated=showEn;localTranslations.clear();scenes=false;looping=false;sentenceStop=true;done=false;playerLine=0;
    box.showModal();document.documentElement.classList.add('vs-lock');
    media(!inVideo);
    if(review&&(!inVideo||times))jump(current,true);
  }
  function close(){
    if(!box.open)return;
    direct=false;
    if(!el('overlay').hidden)dismiss();
    shStop();pause();stopSample();persist();box.close();
    if(remember&&book===COURSE&&document.getElementById('s-script').classList.contains('on')){
      rdFollow(part,current);resumeLabel();
      if(typeof navSave==='function')navSave();
    }
    document.documentElement.classList.remove('vs-lock');
    if(document.getElementById('s-vocab')?.classList.contains('on'))renderVocab();
  }
  function back(){if(el('overlay').hidden)close();else dismiss();}
  action('back',close);
  box.oncancel=e=>{e.preventDefault();back();};
  box.addEventListener('keydown',e=>{
    if(!el('overlay').hidden||e.target.tagName==='SELECT'||e.metaKey||e.ctrlKey||e.altKey)return;
    if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();el('play').click();}
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();el(e.key==='ArrowLeft'?'before':'after').click();}
  });
  function suspend(){if(box.open){pause();stopSample();persist();}}
  window.addEventListener('pagehide',suspend);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend();});
  return {open,close,back,source,savedEntry,deck,resumeLabel,explain,isOpen:()=>box.open};
})();


// ── INIT ─ Application screens and course tools
// The student's own text stays in the same browser storage as the course.
var MyWork=(function(){
  'use strict';
  var fields=['ctext','title','greet','hook','setup','make','test','result','q','tags'];
  function el(id){return document.getElementById(id);}
  function val(v){return typeof v==='string'?v.trim():'';}
  function has(p){return !!p&&fields.some(function(k){return !!val(p[k]);});}
  function data(){return S.aud||(S.aud={});}
  function bi(c,e){return c+' <span class="en-x" lang="en">'+e+'</span>';}
  function p(v){return '<p class="fo-quote" dir="auto">'+esc(val(v))+'</p>';}
  function title(c,e){return '<h3>'+bi(c,e)+'</h3>';}
  function hint(c,e){return '<div class="fo-hint">'+bi(c,e)+'</div>';}
  function button(c,e,fn,style){
    return '<button type="button" class="'+(style||'fo-text')+'" onclick="'+fn+'">'+bi(c,e)+'</button>';
  }
  function jump(to,c,e,style){
    return button(c,e,"MyWork.go('"+to+"')",style);
  }
  function piece(c,e,v){
    return val(v)?'<div class="fo-piece"><b>'+bi(c,e)+'</b>'+p(v)+'</div>':'';
  }
  function note(post){
    return '<div class="fo-article">'+(val(post.ctext)?'<small>'+bi('封面文字','Cover')+' · '+esc(val(post.ctext))+'</small>':'')+
      (val(post.title)?'<h4>'+esc(val(post.title))+'</h4>':'')+
      p(postBody(post))+(val(post.tags)&&!postTags(post.tags).length?p(post.tags):'')+'</div>';
  }
  // Take a text-only snapshot once, on first complete check or manual confirmation.
  function capture(){
    var a=data(),P=S.post;
    if(!has(P)||has(a.original))return false;
    a.original={};
    fields.forEach(function(k){a.original[k]=val(P[k]);});
    return true;
  }
  function plan(){
    var P=S.plan||{};
    if(has(S.post)&&(S.postDone||S.post.checked)&&capture())save();
    el('folio-idea').innerHTML=val(P.diff)?
      '<div class="fo-call">'+piece('我的切入点','What makes my challenge different',P.diff)+'</div>':
      '<div class="fo-call">'+hint('还没想好拍什么？可以先记下一个想法。','Need an idea? Sketch out a challenge first.')+jump('plan','去规划','Plan my challenge')+'</div>';
    var content=piece('怎样算成功','My goal',P.crit)+piece('准备怎么拍','Rounds and results',P.rounds);
    el('folio-plan').innerHTML=content?'<section class="fo-call"><div class="fo-pair">'+content+'</div>'+
      hint('把成功标准写进挑战设定，让观众在结尾能判断你做到了没有。','State the goal in the setup. Show the viewer how to judge the outcome at the end.')+'</section>':'';
    el('folio-expect').innerHTML=val(P.aud)?'<div class="fo-call">'+piece('我想得到的回应','The response I want',P.aud)+'</div>':'';
    check(false);
  }
  function check(complete){
    if(complete)capture();
    var P=S.post||{},plan=S.plan||{};
    el('folio-compare').innerHTML=val(plan.crit)?
      '<div class="fo-call">'+title('观众能判断你成功了吗？','Can viewers tell if you succeeded?')+
      '<div class="fo-pair">'+piece('挑战标准','My goal',plan.crit)+(piece('我的结果','My result',P.result)||
        hint('还没写结果。','No result yet.'))+'</div></div>':'';
  }
  function done(){
    var A=S.aud||{};
    // Preserve previously completed audience checks saved in the old format.
    return !!(val(A.real)&&(val(A.reply)||val(A.revision)||A.fix));
  }
  function saveResponse(){
    var A=data();
    A.real=el('aud-real').value;
    A.reply=el('aud-reply').value;
    A.revision=el('aud-revision').value;
    save();status();
  }
  function status(){
    var A=S.aud||{};
    var ready=done();
    el('folio-finish').hidden=!ready;
    el('folio-status').innerHTML=ready?bi('已完成观众对照','Audience check complete'):
      !val(A.real)?bi('还没收到评论？可以稍后回来。','No comments yet? Come back later.'):
      bi('写一句回复或修改一句原稿，就能完成对照。','Add a reply or revise a line to finish.');
  }
  function field(id,c,e,placeholder,value){
    return '<label class="fo-field" for="aud-'+id+'">'+bi(c,e)+'</label>'+
      '<textarea id="aud-'+id+'" rows="3" placeholder="'+escAttr(placeholder)+'" oninput="MyWork.saveResponse()">'+esc(value||'')+'</textarea>';
  }
  function audience(){
    var a=S.aud||{},P=S.post||{},plan=S.plan||{};
    if(has(P)&&!has(a.original)&&capture()){a=data();save();}
    var original=has(a.original)?a.original:P;
    var expectation=piece('发帖前，我希望大家……','What I hoped viewers would say',plan.aud);
    var view=has(original)?'<details><summary>'+bi('查看我的初稿','Read my original draft')+'</summary>'+note(original)+'</details>':'';
    el('folio-aud').innerHTML='<h2>'+bi('观众的反应和你想的一样吗？','Did viewers respond as you expected?')+'</h2>'+
      '<section class="fo-block">'+(expectation||piece('我问了观众什么','My question for viewers',original.q)||
        hint('规划里还没写下对观众的期待，可以直接从同学的评论开始。','You can start with a classmate’s comment, even without a prediction.'))+
        view+'</section>'+
      '<section class="fo-block">'+field('real','收到的一条评论','A comment I received','摘录或概括内容，不用写姓名',a.real)+
      hint('只记下同学的原话或大意，省略姓名。','Quote or paraphrase the comment without names.')+
      (typeof PADLET_URL!=='undefined'&&PADLET_URL?'<a class="fo-text" href="'+escAttr(PADLET_URL)+'" target="_blank" rel="noopener noreferrer">'+bi('去班级墙查看 ↗','Open the class wall')+'</a>':'')+'</section>'+
      '<section class="fo-block">'+title('接下来，选一种回应','Choose how to respond')+
      hint('回一句，或把原帖中的一句话改得更清楚。两项都可以保留。','Reply to the reader or clarify one line of your post. You can keep both.')+
      '<button type="button" class="rw-entry rw" onclick="PhraseLab.bank(\'aud-reply\',3)">找表达 · Phrase bank ↗</button>'+
      field('reply','回复同学','My reply','你刚才问的那个地方，其实……',a.reply)+
      field('revision','改写原帖中的一句话','My revised line','我会把这句话改成……',a.revision)+
      hint('内容保存在本机，初稿会保留，也不会自动发布。','Your original stays intact. Drafts stay on this device until you share them yourself.')+'</section>'+
      '<div id="folio-status" role="status"></div><div class="fo-actions">'+
      button('查看作品集','My portfolio','openPortfolio()','fo-soft')+
      '<button type="button" id="folio-finish" class="fo-solid" onclick="showWriteSummary()">'+bi('查看总结','View summary')+' →</button>'+
      button('稍后继续','Return to unit','backToHub()')+'</div>';
    status();
  }
  function writing(){
    var a=S.aud||{},P=S.post||{},plan=S.plan||{},old=has(a.original);
    var x='';
    if(has(P)||old){
      var original=old?a.original:P;
      var changed=old&&has(P)&&fields.some(function(k){return val(P[k])!==val(original[k]);});
      x+='<section class="fo-block">'+title(old?'我的初稿':'正在写的笔记',old?'Original draft':'Work in progress')+
        note(original)+(changed?'<details><summary>'+bi('查看当前稿','Compare the current draft')+'</summary>'+note(P)+'</details>':'')+
        (S.postDone?hint('你已确认在班级墙发过帖。','You marked your post as shared on the class wall.'):hint('尚未确认发布。','Sharing has not been confirmed.'))+
        jump('post','继续编辑','Edit my post')+'</section>';
    }else{
      x+='<section class="fo-block">'+title('还没有视频笔记','No video note yet')+
        (piece('我的构思','My idea',plan.diff)||hint('从一个想试试的挑战开始。','Choose a challenge you would like to try.'))+
        '<div class="fo-actions">'+jump('plan','规划挑战','Plan')+jump('post','写第一稿','Start writing','fo-solid')+'</div></section>';
    }
    var response=piece('收到的评论','Comment received',a.real)+piece('我的回复草稿','My reply draft',a.reply)+piece('我改写的句子','My revised line',a.revision);
    var fixes={word:['换个说法','Change the wording'],context:['加一点背景','Add context'],joke:['换个方式讲笑话','Retell the joke'],none:['保留原文','Keep the original']};
    if(a.fix&&Object.prototype.hasOwnProperty.call(fixes,a.fix))response+=hint('先前的选择 · '+fixes[a.fix][0],'Previous choice · '+fixes[a.fix][1]);
    return x+'<section class="fo-block">'+title('对照观众','Audience check')+
      piece('我的预期','What I expected',plan.aud)+(response||hint('收到评论后，在这里对照原稿，练习回复或修改。','When feedback arrives, revisit your draft to reply or revise.'))+
      jump('aud',response?'继续对照':'记录回应',response?'Edit reflection':'Add feedback')+'</section>';
  }
  function practice(){
    var list=[], wk=S.wk||{};
    if(val(S.comment)||val(S.reply)||S.formDone){
      list.push('<section class="fo-block">'+title('单元评论与回复','Unit comments and replies')+
        piece('我的评论','My comment',S.comment)+piece('我的回复','My reply',S.reply)+
        (S.formDone?hint('你已确认提交问卷。这里只显示本机写过的内容。','You marked the form as submitted. Only drafts saved here are shown.'):'')+'</section>');
    }
    Object.keys(wk).reverse().forEach(function(id){
      var item=wk[id]||{};
      if(!val(item.c))return;
      var src=typeof WEEKLY!=='undefined'&&WEEKLY.find(function(w){return w.id===id;});
      list.push('<section class="fo-block">'+title('每周一帖'+(src&&src.start?' · '+esc(src.start):''),'Weekly post')+
        (src?piece('原帖','Original post',src.text):'')+piece('我的评论','My comment',item.c)+'</section>');
    });
    return list.join('')||'<section class="fo-block">'+title('还没有评论草稿','No drafts yet')+
      hint('在「每周一帖」写一条评论，就能回来重读。','Your weekly comments will appear here.')+jump('weekly','去每周一帖','Weekly post','fo-solid')+'</section>';
  }
  function select(section){
    var b=el('folio-book');
    b.querySelectorAll('[data-fo]').forEach(function(x){x.setAttribute('aria-pressed',String(x.dataset.fo===section));});
    el('folio-body').innerHTML=section==='writing'?writing():practice();
    el('folio-body').scrollTop=0;
  }
  function open(section){
    var book=el('folio-book');
    if(!book){
      book=document.createElement('dialog');book.className='folio';book.id='folio-book';
      book.setAttribute('aria-labelledby','folio-title');
      book.innerHTML='<header><h2 id="folio-title">'+bi('我的作品集','My portfolio')+'</h2>'+
        '<button type="button" class="fo-close" autofocus aria-label="关闭 Close" onclick="MyWork.close()">×</button></header>'+
        '<div class="fo-tabs"><button type="button" data-fo="writing">'+bi('挑战作品','My challenge')+'</button>'+
        '<button type="button" data-fo="practice">'+bi('评论练习','Comments')+'</button></div>'+
        '<div id="folio-body" tabindex="0"></div>';
      book.querySelectorAll('[data-fo]').forEach(function(b){b.onclick=function(){select(b.dataset.fo);};});
      document.body.appendChild(book);
    }
    select(section==='practice'?'practice':'writing');
    if(!book.open)book.showModal();
  }
  function close(){var book=el('folio-book');if(book&&book.open)book.close();}
  function go(dest){
    close();
    if(dest==='weekly'){goWeekly();return;}
    tJump(dest);
    if(dest==='post')pgSet('s-post',0);
  }
  return {open:open,close:close,go:go,plan:plan,check:check,capture:capture,audience:audience,done:done,saveResponse:saveResponse};
})();
function openPortfolio(){MyWork.open();}

// Practice by purpose. All examples are editable models. No post is submitted here.
var PhraseLab=(function(){
  'use strict';
  const groups=[
    ['夸奖','Compliment','Praise one detail you noticed.',[
      ['这个发型太适合你了！','Zhège fàxíng tài shìhé nǐ le!','That hairstyle really suits you!'],
      ['你说得真地道！','Nǐ shuō de zhēn dìdao!','You sound so natural!'],
      ['这个转场好自然！','Zhège zhuǎnchǎng hǎo zìrán!','That transition is so smooth!']
    ]],
    ['好奇','Show curiosity','Invite the creator to tell more of the story.',[
      ['好奇你是怎么想到的。','Hàoqí nǐ shì zěnme xiǎngdào de.','I wonder how you came up with this.'],
      ['有点好奇，后来呢？','Yǒudiǎn hàoqí, hòulái ne?','I’m curious. What happened next?'],
      ['想看看大家的反应！','Xiǎng kànkan dàjiā de fǎnyìng!','I’d love to see everyone’s reaction!']
    ]],
    ['认同','Agree','Respond to someone who shares your view.',[
      ['我也这么觉得！','Wǒ yě zhème juéde!','I think so too!'],
      ['你说到我心里去了。','Nǐ shuō dào wǒ xīnli qù le.','You took the words right out of my mouth.'],
      ['我也是，第一眼没认出来。','Wǒ yě shì, dì yī yǎn méi rèn chūlái.','Same here. I didn’t recognize him at first.']
    ]],
    ['接话','Add on','Build on a comment with a related detail or experience.',[
      ['说到这个，我也试过。','Shuōdào zhège, wǒ yě shìguo.','Speaking of that, I’ve tried it too.'],
      ['我倒是先注意到了眉毛。','Wǒ dàoshi xiān zhùyì dào le méimao.','What I noticed first was the eyebrows.'],
      ['你这么一说，还真有点像！','Nǐ zhème yì shuō, hái zhēn yǒudiǎn xiàng!','Now that you mention it, I see the resemblance!']
    ]],
    ['提问','Ask','Ask for a specific detail without putting the creator on the spot.',[
      ['想问一下，一共花了多久？','Xiǎng wèn yíxià, yígòng huā le duōjiǔ?','Could I ask how long it took in total?'],
      ['这个颜色叫什么呀？','Zhège yánsè jiào shénme ya?','What’s this shade called?'],
      ['下次还会再试吗？','Xià cì hái huì zài shì ma?','Will you try it again?']
    ]],
    ['开场','Start a post','Set up a challenge and give viewers a reason to keep watching.',[
      ['大家好，今天来试个新玩法！','Dàjiā hǎo, jīntiān lái shì ge xīn wánfǎ!','Hi everyone! Let’s try something new today.'],
      ['你们都说我不敢试。','Nǐmen dōu shuō wǒ bù gǎn shì.','You all said I wouldn’t dare try it.'],
      ['今天我就挑战一天只说中文！','Jīntiān wǒ jiù tiǎozhàn yì tiān zhǐ shuō Zhōngwén!','Today I’m challenging myself to speak only Chinese for a day!']
    ]],
    ['互动','Invite replies','End your post with a question people can answer easily.',[
      ['你们觉得挑战成功了吗？','Nǐmen juéde tiǎozhàn chénggōng le ma?','Do you think I pulled it off?'],
      ['换成你，你会怎么做？','Huàn chéng nǐ, nǐ huì zěnme zuò?','What would you do in my place?'],
      ['下次想看我挑战什么？','Xià cì xiǎng kàn wǒ tiǎozhàn shénme?','What should I try next?']
    ]]
  ];
  const phrases=new Set(groups.flatMap(g=>g[3].map(p=>p[0])));
  const postFields=[['pf-greet','打招呼 · Greeting'],['pf-hook','动机 · Motivation'],['pf-setup','挑战设定 · Challenge'],['pf-make','准备 · Preparation'],['pf-test','挑战过程 · Process'],['pf-result','结果 · Result']];
  const box=document.createElement('dialog');
  box.id='px-lab';box.className='px-zone';box.setAttribute('aria-labelledby','px-title');
  box.innerHTML='<header><h2 id="px-title"></h2><button type="button" class="px-x" aria-label="关闭 Close" data-op="close">×</button></header><div id="px-body"></div><div role="status" aria-live="polite" id="px-info"></div>';
  document.body.appendChild(box);
  const get=id=>document.getElementById(id),body=get('px-body');
  let mode='',field='',group=0,quiz=[],pos=0,utterance=null,dirty=false;
  const msg=t=>{get('px-info').textContent=t;if(t&&!box.open)toast(t,'');};
  function stop(){
    if(utterance&&window.speechSynthesis){utterance.onerror=null;window.speechSynthesis.cancel();utterance=null;}
  }
  function read(zh){
    stop(); msg('');
    if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){
      if(location.protocol==='file:'||phrases.has(zh))msg('此设备没有可用的中文朗读。 Chinese voice unavailable.');
      else speak(zh);
      return;
    }
    if(audCur)audCur.pause();++audTok;
    const u=new SpeechSynthesisUtterance(zh);utterance=u;
    u.lang='zh-CN';u.rate=.88;
    const voice=speechSynthesis.getVoices().find(v=>/^zh[-_]CN/i.test(v.lang)&&v.localService);
    if(voice)u.voice=voice;
    u.onerror=()=>{if(utterance===u)msg('请检查设备的中文语音。 Check your device’s Mandarin voice.');};
    speechSynthesis.speak(u);
  }
  function launch(title){
    get('px-title').textContent=title;msg('');dirty=false;
    if(!box.open)box.showModal();
    body.scrollTop=0;
  }
  function close(){
    stop();box.close();
    if(dirty){
      if(get('s-vocab').classList.contains('on'))renderVocab();
      if(get('s-prac').classList.contains('on'))renderPrac();
    }
    dirty=false;
  }
  box.oncancel=e=>{e.preventDefault();close();};
  function bank(target,first){
    field=target||'';group=first||0;mode='bank';
    body.innerHTML='<div class="px-intents" role="group" aria-label="用途 Purpose">'+groups.map(([cn,en],i)=>'<button type="button" data-op="choose" data-i="'+i+'">'+cn+'<small>'+en+'</small></button>').join('')+'</div>'+
      (field==='post'?'<label class="px-field">插入位置 · Insert into <select id="px-field">'+postFields.map(([id,t])=>'<option value="'+id+'">'+t+'</option>').join('')+'</select></label>':'')+'<div id="px-results"></div>';
    renderGroup();launch('找表达 · Phrase bank');
  }
  function renderGroup(){
    body.querySelectorAll('[data-op="choose"]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.i===group)));
    const g=groups[group];
    get('px-results').innerHTML='<p class="px-guide">'+esc(g[2])+'</p>'+g[3].map(([zh,py,en],i)=>{
      const saved=vocabSaved().includes(zh);
      return '<article><h3>'+esc(zh)+'</h3><p class="px-py">'+esc(py)+'</p><p lang="en">'+esc(en)+'</p><div class="px-ops" data-i="'+i+'">'+
        '<button type="button" data-op="say" aria-label="听 '+escAttr(zh)+' Listen">▷ 听 <span>Listen</span></button>'+
        '<button type="button" data-op="save" aria-pressed="'+saved+'">'+(saved?'★ 已存 Saved':'☆ 收藏 Save')+'</button>'+
        (field?'<button type="button" class="px-primary" data-op="insert">插入 Insert</button>':'<button type="button" data-op="copy">复制 Copy</button>')+'</div></article>';
    }).join('');
    msg('');
  }
  function insert(zh){
    const target=get(field==='post'?get('px-field').value:field);
    if(!target){msg('输入框已关闭。 Please reopen the editor.');return;}
    const end=target.selectionEnd==null?target.value.length:target.selectionEnd;
    target.setRangeText(zh,target.selectionStart??end,end,'end');
    target.dispatchEvent(new Event('input',{bubbles:true}));close();target.focus();target.scrollIntoView({block:'center'});
  }
  async function copy(zh,b){
    try{await navigator.clipboard.writeText(zh);msg('已复制，可以粘贴后修改。 Copied. Make it your own.');}
    catch(e){
      const r=document.createRange();r.selectNodeContents(b.closest('article').querySelector('h3'));
      const s=window.getSelection();s.removeAllRanges();s.addRange(r);
      msg('长按已选文字复制。 Press and hold the selected text to copy.');
    }
  }
  function review(){
    if(vocabTab==='mine'){
      if(!vocabSaved().length)return bank();
      prDeck='v';S.book=prDeck;save();wbStart();return;
    }
    if(vocabTab==='spoken'){spNew();get('sp-quiz').scrollIntoView({block:'center'});return;}
    mode='review';pos=0;
    const grammar=vocabTab==='grammar';
    const data=grammar?GRAMMAR.map(g=>[g.te,g.t,g.ex,g.de]):VOCAB.map(v=>[v.en,v.w,v.py,'']);
    quiz=shuffle(data.slice()).slice(0,5);
    if(!quiz.length)return;
    renderCard();launch(grammar?'句式自测 · Patterns':'词汇自测 · Key words');
  }
  function renderCard(){
    const [cue,zh,example,extra]=quiz[pos];
    body.innerHTML='<div class="px-card"><small>'+(pos+1)+' / '+quiz.length+'</small><p>试着用中文说 · Say it in Chinese</p><h3>'+esc(cue)+'</h3>'+
      '<button type="button" class="px-primary" data-op="reveal">看答案 · Reveal</button>'+
      '<section hidden><h3>'+esc(zh)+'</h3><p>'+esc(example)+'</p><p>'+esc(extra)+'</p><div class="px-ops"><button type="button" data-op="listen">▷ 听 Listen</button><button type="button" data-op="advance" class="px-primary">'+(pos===quiz.length-1?'完成 Done':'下一张 Next')+'</button></div></section></div>';
  }
  function vocabAction(){
    const n=vocabSaved().length;
    get('px-review').textContent=({mine:n?'练我的生词 · '+n+'　Practise saved words':'找表达 · Explore phrases',all:'重点词自测 · Practise key words',grammar:'句式自测 · Practise patterns',spoken:'听句子选表达 · Listening quiz'})[vocabTab];
  }
  box.addEventListener('click',e=>{
    const b=e.target.closest('[data-op]');if(!b)return;
    const op=b.dataset.op;
    if(op==='close')return close();
    if(op==='choose'){stop();group=+b.dataset.i;renderGroup();return;}
    if(mode==='review'){
      if(op==='reveal'){b.hidden=true;const panel=body.querySelector('section');panel.hidden=false;panel.querySelector('button').focus();}
      if(op==='listen')read(quiz[pos][3]?quiz[pos][2]:quiz[pos][1]);
      if(op==='advance'){stop();if(++pos>=quiz.length)return close();renderCard();body.querySelector('button').focus();}
      return;
    }
    const [zh,py,en]=groups[group][3][+b.closest('[data-i]').dataset.i];
    if(op==='say')read(zh);
    if(op==='insert')insert(zh);
    if(op==='copy')copy(zh,b);
    if(op==='save'){
      const saved=vocabSaved(),idx=saved.indexOf(zh);
      if(idx<0){addMyWord(zh,py,en,'表达库',true);if(S.learnedW)S.learnedW=S.learnedW.filter(w=>w!==zh);}
      else saved.splice(idx,1);
      save();dirty=true;b.setAttribute('aria-pressed',String(idx<0));b.textContent=idx<0?'★ 已存 Saved':'☆ 收藏 Save';
      msg(idx<0?'已加入我的生词 · Saved to My words':'已取消收藏 · Removed from My words');
    }
  });
  let shown=[];
  function browse(which){
    const items=prDeckItems(),r=srs(),title=prDecks().find(d=>d[0]===prDeck);
    shown=which==='new'?items.filter(x=>!r[x.k]||!r[x.k].b).slice(0,prNewLeft(items)):which==='due'?prDueList(items):items;
    const heading=which==='new'?'今日待学 · New today':which==='due'?'待复习 · Due now':'单词列表 · Word list';
    wbOpen('<div class="px-browse px-zone"><div class="wb-ph">'+heading+' ('+shown.length+')<button type="button" class="px-x" onclick="wbClose()" aria-label="关闭 Close">×</button></div><div class="px-origin">'+esc(title?title[1]:'')+'</div>'+
      (!shown.length?'<p>这组暂时没有词。 Nothing here right now.</p>':which?'<button type="button" class="px-primary" onclick="wbClose();wbStart(\''+which+'\')">'+(which==='new'?'学新词 · Study new words':'开始复习 · Review now')+'</button>':'')+
      shown.map((x,i)=>{
        const rec=r[x.k],tag=!rec||!rec.b?'新词 · New':rec.due<=Date.now()?'待复习 · Due':rec.b>=PR_MASTER?'已掌握 · Mastered':'学习中 · Learning';
        return '<button type="button" class="px-listen" onclick="PhraseLab.play('+i+')"><strong>▷ '+esc(x.zh)+'</strong><span>'+esc(x.py||'')+'</span><div>'+esc(x.en)+'</div><small>'+tag+(rec&&rec.b&&rec.due>Date.now()?' · '+esc(prWhen(rec.due)):'')+'</small></button>';
      }).join('')+'</div>');
  }
  return {bank,review,vocabAction,browse,stop,play:i=>prSay(shown[i]),read,isPhrase:w=>phrases.has(w)};
})();

// Shared student screens. Reading another video's progress never changes the active course.
var catalogParent='s-home',discoveryParent='s-discover',discoverTopic='',libraryScroll=0;
const rwId=id=>document.getElementById(id);
function currentPage(){return document.querySelector('.screen.on')?.id;}
const rwTitles=['','我的新形象有没有很惊艳？','一周只嗦粉，外国人受得了吗？','用 100 块逛德国超市'];
const rwEnglish=['','How do you like my new look?','A week of rice noodles','A German grocery run on 100 yuan'];
function rwCourse(n){return n===COURSE?S:S.cv?.[n]||{};}
function courseStats(n){
 const v=rwCourse(n),c=n===1?C1:COURSES[n];
 const qs=n===1?c.Qs:c.qs,modes=n===1?c.MODEQ:c.modeq;
 const picks=v.ccPick||{};
 const tasks=[v.videoSeen,v.scriptSeen,v.cardsDone||v.cardRound,v.gamesDone,
  qs.every((x,i)=>v.qPick?.[i]!=null),v.stageCorrect!=null,v.modeVer===5&&Object.keys(v.modePicks||{}).length>=modes.length,
  CHOICES[n].every((q,i)=>q.type==='think'||picks[i]!=null)];
 if(n===1)tasks.push([0,1,2].every(i=>S.dmDone?.[i]),S.likeGuess);
 return tasks.map(Boolean);
}
function courseActivity(n){return !!(Object.keys(rwCourse(n).visit||{}).length||courseStats(n).some(Boolean));}
function routeChanged(prev,id){
 if(prev!==id)PhraseLab.stop();
 if(prev==='s-discover')libraryScroll=window.scrollY;
 if(id==='s-video'||(NAV_BACK&&NAV_ROOT==='s-discover'))discoveryParent='s-discover';
 else if(['s-weekly','s-chall'].includes(id)&&prev!==id)discoveryParent=['s-report','s-discover','s-home','s-hub'].includes(prev)?prev:'s-discover';
 if(['s-report','s-discover','s-prac','s-video-hub','s-video','s-weekly','s-chall'].includes(id))rwId('lvbadge').textContent='';
 if(id==='s-hub'||UNIT_SCR[id]){S.projectActive=!!UNIT_MODE;save();}
 document.body.dataset.screen=id;
 if(id==='s-home')renderLanding();
}
function rwLink(icon,cn,en,fn,info=''){
 return `<button type="button" class="rw-link" onclick="${fn}"><span class="rw-ic">${ico(icon,22)}</span><span>${esc(cn)}<small>${esc(en)}</small></span><em>${esc(info)} ›</em></button>`;
}
function rwCover(n){
 const four='<path d="M0 -13Q2 -2 12 0Q2 2 0 13Q-2 2 -12 0Q-2 -2 0 -13" fill="#fff7dc"/>';
 const art=[
 '',
 `<g transform="translate(115 72) rotate(-22)"><rect x="-10" y="35" width="20" height="53" rx="9" fill="#cc5937"/><ellipse rx="51" ry="54" fill="#b44c36"/><ellipse cy="-4" rx="50" ry="53" fill="#fff1cb"/><ellipse cy="-4" rx="41" ry="44" fill="#749b94"/><path d="M-34 5Q-35 -32 -7 -35Q17 -43 27 -9Q19 -12 10 -29Q4 -17 -14 -13Z" fill="#342d2c"/><path d="M-25 26 24 -24M-11 34 30 -7" stroke="#fff7e9" stroke-opacity=".54" stroke-width="6" stroke-linecap="round"/></g><g transform="translate(55 103) rotate(-21)"><path d="M-6 -24 7 -24 8 49Q0 56 -7 49Z" fill="#28605b"/><rect x="-17" y="-46" width="34" height="36" rx="3" fill="#2c3933"/><path d="M-16 -19H16" stroke="#f2c965" stroke-width="6"/></g><g transform="translate(202 36)">${four}</g><g transform="translate(187 67) scale(.52)">${four}</g>`,
 `<path d="M35 82C46 158 186 158 205 82Z" fill="#ee7449"/><path d="M59 120Q114 141 181 120" fill="none" stroke="#ac3820" stroke-width="7"/><ellipse cx="120" cy="81" rx="85" ry="23" fill="#fff3da"/><ellipse cx="120" cy="82" rx="74" ry="15" fill="#bc4923"/><g stroke="#ffdb83" fill="none" stroke-width="5" stroke-linecap="round"><path d="M99 88Q114 76 109 50Q102 22 126 31Q140 33 128 56Q120 74 147 84"/><path d="M88 84Q106 79 101 50Q96 17 127 22Q151 26 137 55Q127 72 159 84"/><path d="M109 88Q120 76 117 51T121 40Q119 70 130 88"/></g><path d="m118 38 116 -29M113 46 124 -20" stroke="#673927" stroke-width="5" stroke-linecap="round"/><path d="M66 84Q40 33 83 67Q100 41 91 75L75 88Z" fill="#6c933a"/><path d="M164 75l12 6M82 76l-6 -12" stroke="#a8b356" stroke-width="7"/>`,
 `<g transform="rotate(5 119 79)"><rect x="76" y="2" width="23" height="116" rx="12" transform="rotate(-21 89 65)" fill="#e09a43"/><path d="M75 25l-11 13m18 4L71 57" stroke="#ffe49b" stroke-width="5"/><path d="M143 65Q122 31 154 27Q176 -1 188 33Q210 59 161 71Z" fill="#416e50"/><path d="M161 65 175 26" stroke="#abcd65" stroke-width="4"/><rect x="113" y="24" width="32" height="63" rx="4" fill="#fff3ef"/><path d="M113 26 120 11H139L145 26Z" fill="#43938e"/><circle cx="129" cy="46" r="7" fill="#e37247"/><path d="M46 58H201L181 139H64Z" fill="#f6c676"/><path d="M46 61H201" stroke="#e3754b" stroke-width="10" stroke-linecap="round"/><path d="M92 70Q117 145 154 70" stroke="#8c4a34" fill="none" stroke-linecap="round" stroke-width="7"/></g><g transform="translate(37 36)">${four}</g>`
 ][n];
 return `<svg class="rw-art" viewBox="0 0 240 156" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><rect width="240" height="156" fill="${['','#f4c9ae','#f6dfad','#b4d6ca'][n]}"/><circle cx="119" cy="96" r="86" fill="#fff9de" opacity=".35"/><ellipse cx="122" cy="141" rx="78" ry="8" fill="#543320" opacity=".1"/>${art}</svg>`;
}
function rwCard(n){
 const arr=courseStats(n),count=arr.filter(Boolean).length,pc=Math.round(count/arr.length*100);
 const author=n===1?'铁蛋儿 Tyler':COURSES[n].creator;
 return `<button type="button" class="rw-course" onclick="openCourse(${n})">
  <div class="rw-thumb">${rwCover(n)}<span>0${n}</span></div>
  <div class="rw-desc"><div class="rw-over">${esc(author)}<span>${count===arr.length?'✓ 已完成':count+'/'+arr.length}</span></div>
  <strong>${rwTitles[n]}</strong><small lang="en">${rwEnglish[n]}</small>
  <div class="rw-track" aria-hidden="true"><i style="width:${pc}%"></i></div></div></button>`;
}
function rwProject(){
 const [a,b]=unitProgress();
 return rwLink('pen','发帖与互动','Unit project','openUnitProject()',a+'/'+b);
}
function renderCatalog(){
 const el=rwId('challenge-video-content');el.className='rw';
 el.innerHTML=`<div class="rw-path"><strong>每条精讲视频</strong><p>学表达　→　看懂视频　→　读评论</p><small>Language basics　·　Understand　·　Read comments</small>
 <small>视频二、三目前开放前两课。所有单元项目任务都可以提前查看。</small></div>
 <div class="rw-grid">${[1,2,3].map(rwCard).join('')}</div>
 <div class="rw-head"><h2>单元项目 <small>Project</small></h2></div>
 ${rwProject()}<div class="rw-head"><h2>课外练习 <small>Explore</small></h2></div>${rwLink('film','更多视频','Independent viewing','goDiscover()')}`;
}
function resumeSite(){
 if(S.projectActive){openUnitProject();if(pathCurrent())hubContinue();return;}
 const n=S.course||1;
 if(!homeStarted()){openCourse(1);goWatch();return;}
 openCourse(n);if(pathCurrent())hubContinue();
}
function rwListen(){openCourse(S.course||1);goScript();}
function renderLanding(){
 const n=S.course||1,project=S.projectActive,pr=unitProgress(),arr=courseStats(n),step=arr.indexOf(false);
 const task=project?UNIT_LV.tasks.find(t=>!t.done()):coursePath(n).flatMap(l=>l.tasks)[step];
 const recent=homeStarted()||project;
 rwId('rw-action').innerHTML=`<button id="home-start" type="button" onclick="homeStart()">${recent?(task?'继续学习　Continue':'查看课程　Review'):'开始学习　Start learning'} <span>→</span></button>${recent?'<div class="rw-current">'+(project?'单元项目':'视频 '+n)+' · '+(task?task.n:'已完成')+'</div>':''}`;
 rwId('rw-courses').innerHTML=[1,2,3].map(rwCard).join('');
 rwId('rw-project').innerHTML=rwProject();
 const position=guideFor(n).at(+listeningState(n).listenProgress);
 rwId('rw-shortcuts').innerHTML=rwLink('play',position?'继续听读 · 第 '+position.idx+' 句':'边听边读','Video '+n+' · Listen & read','rwListen()')+rwLink('mail','每周一帖','Weekly post','goWeekly()')+rwLink('cards','今日练习','Daily practice','goPrac()');
}
function goDiscover(restore){
 renderDiscover();show('s-discover');
 if(restore)requestAnimationFrame(()=>window.scrollTo(0,libraryScroll));
}
function renderDiscover(){
 const list=vidList().filter(v=>!v.draft&&!v.core),topics=['',...new Set(list.map(v=>v.topic).filter(Boolean))],w=weeklyNow()[0];
 if(!topics.includes(discoverTopic))discoverTopic='';
 const rows=list.filter(v=>!discoverTopic||v.topic===discoverTopic);
 const featured=w?`<button class="rw-feature" type="button" onclick="goWeekly()"><div><b>每周一帖　Weekly post</b><strong>${esc(w.text)}</strong><small class="en-x">${esc(w.en||'')}</small><span>${S.wk?.[w.id]?.done?'查看我的评论':'读一读，写评论'}　→</span></div><img src="dog-variants/dog-08-clean.webp" alt=""></button>`:'';
 rwId('rw-discovery').innerHTML=featured+`<div class="rw-links">${rwLink('flag','真实挑战','Real-world tasks','goChall()')}${rwLink('bubbles','找表达','Phrase bank','PhraseLab.bank()')}</div>
 <div class="rw-head"><h2>更多视频 <small>Extra videos</small></h2><small>${rows.length} 条</small></div>
 <div class="rw-filter">${topics.map((t,i)=>`<button type="button" data-topic="${i}" aria-pressed="${t===discoverTopic}">${esc(({food:'美食 Food',life:'日常 Life',custom:'习俗 Customs'})[t]||t||'全部 All')}</button>`).join('')}</div>
 <div class="rw-videos">${rows.map((v,i)=>rwLink(vidDone(v.id)?'check':'play',v.title,v.creator||v.topic||'视频', 'goVideoByIndex('+list.indexOf(v)+')')).join('')||'<p>拓展视频正在准备中 · More videos coming soon</p>'}</div>`;
 rwId('rw-discovery').querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>{discoverTopic=topics[+b.dataset.topic];renderDiscover();rwId('rw-discovery').querySelector('[aria-pressed=true]')?.focus({preventScroll:true});});
}
function goVideoByIndex(idx){const v=vidList().filter(v=>!v.draft&&!v.core)[idx];if(v)goVideo(v.id);}
function renderSummary(){
 const [c,total]=unitProgress();
 rwId('rw-review').innerHTML=`<div class="rw-path"><strong>已完成 ${c} / ${total} 项</strong><p>读读你的观众怎么回应。你想表达的意思，和他们听到的一样吗？</p><small>Did your message come across as you intended?</small></div>
 <div class="rw-links">${rwLink('pen','我的作品集','My portfolio','openPortfolio()')}${rwLink('people','对照观众','Audience check',"tJump('aud')")}${rwLink('book','查看项目','Project tasks','openUnitProject()')}${rwLink('steps','学习报告','Learning record','showReport();revealReport()')}</div>`;
}
function reportBlock(){
 const a=S.aud||{};
 return `<div class="rep-sec"><div class="rep-k">单元学习记录 · Unit overview</div>${[1,2,3].map(n=>{
 const st=courseStats(n),v=rwCourse(n),ans=(v.qResults||[]).filter(x=>x!=null);
 return `<div class="rep-row"><span>${esc(rwTitles[n])}</span><span>任务 ${st.filter(Boolean).length}/${st.length} · ${ans.length?'已答题中答对 '+ans.filter(Boolean).length+'/'+ans.length:'暂无答题'}</span></div>`;
 }).join('')}${[['观众反馈',a.real],['我的回复',a.reply],['修改稿',a.revision]].filter(x=>x[1]).map(([k,v])=>'<div class="rep-row">'+k+'　'+esc(v)+'</div>').join('')}</div>`;
}
function renderMyTools(){
 rwId('rw-tools').innerHTML=`<div class="rw-links">${rwLink('pen','我的作品集','My portfolio','openPortfolio()')}${rwLink('steps','学习报告','Learning record','revealReport()')}</div>
 <div class="rw-settings"><button type="button" onclick="Projector.open()">${ico('play',18)} 课堂投影 <small>Present</small></button>
 <button type="button" id="rw-quiet" onclick="ollieMode(!S.quiet)">${S.quiet?'显示奥莉 · Show Ollie':'收起奥莉 · Hide Ollie'}</button></div>`;
}
function revealReport(){const box=rwId('me-rec');box.open=true;box.scrollIntoView({block:'start'});}
function ollieMode(hide){S.quiet=hide;document.body.classList.toggle('rw-quiet',hide);save();renderMyTools();}


var Projector=(function(){
 let sheet,i=0,cnEn=false,reveal=false;
 function render(){
  const q=Qs[i];
  const list=q.opts.map(o=>`<div class="rw-option ${reveal&&o.correct?'correct':''}">${reveal&&o.correct?'✓ ':''}${esc(o.cn)}${cnEn?'<small>'+esc(o.en||'')+'</small>':''}</div>`).join('');
  sheet.querySelector('.rw-slide').innerHTML=`<small>视频 ${COURSE} · ${esc(COURSE_T[0])}　${i+1} / ${Qs.length}</small>
    <h2>${esc(q.cn)}</h2>${cnEn?'<p>'+esc(q.en||'')+'</p>':''}<div class="rw-options">${list}</div>`;
  const btn=k=>sheet.querySelector('[data-key="'+k+'"]');
  btn('prev').disabled=i===0;btn('next').disabled=i===Qs.length-1;
  btn('answer').textContent=reveal?'隐藏答案 Hide':'揭晓答案 Reveal';
  btn('english').setAttribute('aria-pressed',String(cnEn));
 }
 function open(){
  if(!sheet){
   sheet=document.createElement('dialog');sheet.id='rw-projector';sheet.className='rw';sheet.setAttribute('aria-label','课堂投影 · Present');
   sheet.innerHTML=`<header><strong>课堂投影</strong><button type="button" data-key="english">EN</button><button type="button" data-key="close">退出 ×</button></header><div class="rw-slide" aria-live="polite"></div>
   <footer><button type="button" data-key="prev">‹ 上一题</button><button type="button" data-key="answer">揭晓答案</button><button type="button" data-key="next">下一题 ›</button></footer>`;
   document.body.appendChild(sheet);
   sheet.onclick=e=>{const op=e.target.dataset.key;if(!op)return;
    if(op==='close')return sheet.close();
    if(op==='english')cnEn=!cnEn;
    if(op==='answer')reveal=!reveal;
    if(op==='prev'||op==='next'){i+=op==='prev'?-1:1;reveal=false;}
    render();
   };
   sheet.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();sheet.querySelector(e.key==='ArrowLeft'?'[data-key="prev"]':'[data-key="next"]').click();}};
  }
  i=0;reveal=false;cnEn=false;render();sheet.showModal();
 }
 return {open};
})();

// Course view. Make the next task obvious and keep the full list available.
function courseHeader(cur,done){
 const heading=UNIT_MODE?'发帖与互动':rwTitles[COURSE];
 rwId('hb-course').innerHTML=`<small>第 1 单元　·　${UNIT_MODE?'单元项目':'精讲视频 0'+COURSE}</small><h1>${heading}</h1>
  <p lang="en">${UNIT_MODE?'Unit project · Create a post and join the conversation':rwEnglish[COURSE]}</p>`;
 const lv=cur&&PATH[cur[0]],task=cur&&lv.tasks[cur[1]];
 const nextTitle=task?task.n:UNIT_MODE?'查看项目回顾':'返回课程目录';
 const nextEn=task?task.en:UNIT_MODE?'View project review':'Choose another video';
 const label=cur?(done?'继续':'开始'):'完成';
 rwId('hb-cont').innerHTML=`<button type="button" class="rw-resume" onclick="${cur?'hubContinue()':UNIT_MODE?'showWriteSummary()':'goChallengeVideos()'}">
  <span>${ico(task?task.ic:'check',24)}</span><div><b>${esc(nextTitle)}</b><small>${esc(nextEn)}</small></div><strong>${label}　→</strong></button>`;
 rwId('rw-task-heading').hidden=UNIT_MODE;
 const aside=rwId('tw-box');
 aside.innerHTML=UNIT_MODE?rwLink('pen','我的作品集','My portfolio','openPortfolio()'):'';
}
// One personal check per skill. The first two are specific to the video.
function rwEvidence(){
 const k=COURSE,checks=S.selfCheck||{};
 const items=[
 ['listen'+k,'我能听懂这条视频讲了什么','I can follow this video.',S.videoSeen?'再听一次':'看视频','goWatch()'],
 ['structure'+k,'我能说出这项挑战的过程和结果','I can explain how the challenge went.',stagingDone()?'查看结构':'试一试',"tJump('staging')"],
 ['post','我能写一条结构清楚的挑战笔记','I can write a challenge post.',S.post?.title?'看作品':'写一稿',S.post?.title?'openPortfolio()':"MyWork.go('post')"],
 ['comment','我能写一条切题的评论，接着回复','I can comment and follow up.',S.commentChecked?'看评论':'写评论',S.commentChecked?"MyWork.open('practice')":"tJump('write')"],
 ['audience','我能根据读者的反馈回复或改写','I can respond to feedback or revise my post.',audDone()?'看修改':'看反馈',"tJump('aud')"]
 ];
 return `<section class="me-card rw rw-checks"><h2>我现在能…… <small>Self-check</small></h2>
 <p>自己勾选有把握的能力。前两项对应视频 ${k}，后三项对应单元项目。</p>
 <p class="en-x">Check what you can do. The first two skills refer to Video ${k}. The rest apply to the project.</p>
 ${items.map(([id,cn,en,cta,fn])=>`<div><label><input type="checkbox" ${checks[id]?'checked':''} onchange="updateSkill('${id}',this.checked)"><span>${cn}<small lang="en">${en}</small></span></label><button type="button" onclick="${fn}">${cta} ›</button></div>`).join('')}</section>`;
}
function updateSkill(id,value){S.selfCheck=S.selfCheck||{};S.selfCheck[id]=value;save();}

function creditPractice(n){
 if(n===COURSE){S.cardRound=true;return;}
 S.cv=S.cv||{};S.cv[n]=S.cv[n]||{};S.cv[n].cardRound=true;
}
function mapPriorPractice(){
 if(S.practiceMapped)return;
 // Existing records counted any past practice round toward video 1.
 if(S.prRounds)creditPractice(1);
 S.practiceMapped=true;
}

// ── INIT ──────────────────────────────────────────────────────
load();prSrsMigrate();courseInit();mapPriorPractice();document.body.classList.toggle('rw-quiet',!!S.quiet);document.body.dataset.screen='s-home';
S.unlocked=[0,1,2,3];S.l1Done=l1Complete();
{
 // Seed the local library for refresh and offline use. Online edits still load from content.json.
 const library={"weekly":[{"id":"w1","start":"2026-11-02","kind":"热评","kind_en":"Hot comment","src":"铁蛋「我的新形象有没有很惊艳」评论区","src_en":"From the comments on Tyler's video","link":"","who":"网友","text":"为啥染了黑头发显得更年轻了呢[表情]","en":"How come dyeing his hair black makes him look younger? [sticker]","likes":1491,"words":[["为啥","wèishá","why (informal)"],["染","rǎn","to dye"],["黑头发","hēi tóufa","black hair"],["显得","xiǎnde","to look; to seem"],["年轻","niánqīng","young"]],"q":{"zh":"这位网友觉得铁蛋染了黑头发以后怎么样？","en":"What does this user think of Tyler after he dyed his hair black?","opts":[["看起来更年轻了","He looks younger"],["看起来更老了","He looks older"],["看起来像中国人了","He looks Chinese now"]],"ans":0},"task":{"zh":"学这位网友，用「为啥……呢」给铁蛋写一条评论，问一个你好奇的问题。","en":"Like this user, write a comment to Tyler with 「为啥……呢」, asking something you are curious about.","hint":"为啥你的孩子一眼就认出你了呢？"}},{"id":"w2","start":"2026-11-09","kind":"热评","kind_en":"Hot comment","src":"铁蛋「我的新形象有没有很惊艳」评论区","src_en":"From the comments on Tyler's video","link":"","who":"网友","text":"铁蛋还是黑头发显得你高级，有点像费翔[表情]","en":"Tyler, black hair really makes you look classy — you look a bit like Fei Xiang [emoji]","likes":834,"words":[["还是","háishi","… is better after all"],["高级","gāojí","classy; high-end"],["有点像","yǒudiǎn xiàng","looks a bit like"],["显得","xiǎnde","to look; to seem"],["费翔","Fèi Xiáng","Fei Xiang (a singer)"]],"q":{"zh":"这位网友觉得铁蛋像谁？","en":"Who does this user think Tyler looks like?","opts":[["费翔","Fei Xiang"],["马斯克","Musk"],["巴斯光年","Buzz Lightyear"]],"ans":0},"task":{"zh":"用「有点像……」写一条评论：你觉得染发以后的铁蛋像谁？","en":"Write a comment with 「有点像……」: who do you think Tyler looks like with dyed hair?","hint":"铁蛋染了头发以后有点像……"}},{"id":"w3","start":"2026-11-16","kind":"标题","kind_en":"Post title","src":"小红书视频","src_en":"Xiaohongshu video","link":"https://xhslink.cn/o/UcYyMs7tDP","who":"庐可思议","text":"一周只嗦粉，外国人受得了吗？","en":"One week of only rice noodles: can a foreigner take it?","words":[["一周","yī zhōu","one week"],["只","zhǐ","only"],["嗦粉","suō fěn","to slurp rice noodles (Guangxi)"],["外国人","wàiguórén","foreigner"],["受得了","shòu de liǎo","can stand; can bear"]],"q":{"zh":"这个标题想让观众好奇什么？","en":"What does this title make viewers curious about?","opts":[["外国人能不能一个星期只吃粉","Whether a foreigner can eat only rice noodles for a week"],["哪里的粉最便宜","Where noodles are cheapest"],["怎么自己做粉","How to make noodles yourself"]],"ans":0},"task":{"zh":"学这个标题，用「……受得了吗？」给博主写一条评论。","en":"Like the title, write a comment to the creator with 「……受得了吗？」.","hint":"一周只吃螺蛳粉，你的胃受得了吗？"}},{"id":"w4","start":"2026-11-23","kind":"标题","kind_en":"Post title","src":"小红书视频","src_en":"Xiaohongshu video","link":"https://xhslink.cn/o/2qT9FJzE2H2","who":"德国小伙儿吴雨翔","text":"用100人民币逛德国超市，物价便宜到离谱？","en":"Shopping at a German supermarket with 100 yuan: are prices ridiculously cheap?","words":[["逛","guàng","to stroll; to browse (a shop)"],["超市","chāoshì","supermarket"],["物价","wùjià","prices"],["便宜","piányi","cheap"],["离谱","lípǔ","outrageous; ridiculous (informal)"]],"q":{"zh":"标题说德国超市的东西怎么样？","en":"What does the title say about things in the German supermarket?","opts":[["太贵了","Too expensive"],["和中国的一样","The same as in China"],["便宜得让人不敢相信","So cheap it’s hard to believe"]],"ans":2},"task":{"zh":"用「……到离谱」写一条评论。","en":"Write a comment with 「……到离谱」.","hint":"这块巧克力也太大了，大到离谱！"}},{"id":"w5","start":"2026-11-30","kind":"标题","kind_en":"Post title","src":"小红书视频","src_en":"Xiaohongshu video","link":"https://xhslink.cn/o/AaJVkFxlQF1","who":"罗杰老外不太外","text":"老铁们，这大油边味道舒适挺带派，但是别轻易挑战呐！","en":"Hey buddies, this dayoubian tastes great and is so cool, but don’t take it on lightly!","words":[["老铁","lǎotiě","buddy (Northeastern slang)"],["味道","wèidao","taste; flavor"],["舒适","shūshì","comfortable; here: really satisfying"],["带派","dàipài","cool; impressive (Northeastern slang)"],["轻易","qīngyì","lightly; easily"]],"q":{"zh":"标题里的「老铁们」是在叫谁？","en":"Who is “老铁们” calling in the title?","opts":[["他的老师","His teacher"],["看视频的观众","The viewers"],["饭店老板","The restaurant owner"]],"ans":1},"task":{"zh":"学博主的东北话，用「老铁们」开头写一条评论。","en":"Like the creator’s Northeastern style, start a comment with 「老铁们」.","hint":"老铁们，这大油边看着就香！"}},{"id":"w6","start":"2026-12-07","kind":"标题","kind_en":"Post title","src":"小红书视频","src_en":"Xiaohongshu video","link":"https://xhslink.cn/o/3kW0G35yixM","who":"丹妞在中国","text":"老外第一次打麻将！竟然还赢啦！","en":"A foreigner plays mahjong for the first time, and actually wins!","words":[["老外","lǎowài","foreigner (informal)"],["第一次","dì yī cì","the first time"],["打麻将","dǎ májiàng","to play mahjong"],["竟然","jìngrán","unexpectedly; actually"],["赢","yíng","to win"]],"q":{"zh":"标题里的「竟然」说明什么？","en":"What does “竟然” show in the title?","opts":[["赢了让人没想到","Winning was unexpected"],["博主经常赢","The creator often wins"],["博主输了","The creator lost"]],"ans":0},"task":{"zh":"用「竟然」写一条评论，说说你没想到的事。","en":"Write a comment with 「竟然」 about something you didn’t expect.","hint":"第一次打就赢了，你竟然这么厉害！"}},{"id":"w7","start":"2026-12-14","kind":"标题","kind_en":"Post title","src":"小红书视频","src_en":"Xiaohongshu video","link":"https://xhslink.cn/o/7t21zgTP0iF","who":"曹操来了","text":"卡片机挑战 你的城市出片吗？","en":"Compact camera challenge: is your city photogenic?","words":[["卡片机","kǎpiànjī","compact camera"],["挑战","tiǎozhàn","challenge"],["城市","chéngshì","city"],["出片","chūpiàn","to look good in photos (internet slang)"],["拍照","pāizhào","to take photos"]],"q":{"zh":"「你的城市出片吗？」是在问什么？","en":"What is “你的城市出片吗？” asking?","opts":[["你的城市大不大","Whether your city is big"],["你的城市有没有电影院","Whether your city has a cinema"],["你的城市拍出来的照片好不好看","Whether your city looks good in photos"]],"ans":2},"task":{"zh":"回答标题的问题：用「……很出片」介绍你的城市。","en":"Answer the title: introduce your city with 「……很出片」.","hint":"我的城市秋天很出片！"}},{"id":"w8","start":"2026-12-21","kind":"标题","kind_en":"Post title","src":"小红书视频","src_en":"Xiaohongshu video","link":"https://xhslink.cn/o/4irf17jAvk9","who":"Finn","text":"荷兰人《随机金额吃零食》挑战！","en":"A Dutch guy’s “random amount for snacks” challenge!","words":[["荷兰人","Hélánrén","Dutch person"],["随机","suíjī","random"],["金额","jīn’é","amount of money"],["零食","língshí","snacks"],["挑战","tiǎozhàn","challenge"]],"q":{"zh":"这个挑战是什么？","en":"What is the challenge?","opts":[["抽到多少钱，就用多少钱买零食","Buy snacks with whatever amount he draws"],["每天吃一种零食","Eat one snack a day"],["自己做零食","Make snacks himself"]],"ans":0},"task":{"zh":"用「如果是我……」写一条评论：你会买什么零食？","en":"Write a comment with 「如果是我……」: what snacks would you buy?","hint":"如果是我抽到100块，我会买很多辣条！"}},{"id":"w9","start":"2026-12-28","kind":"标题","kind_en":"Post title","src":"小红书视频","src_en":"Xiaohongshu video","link":"https://xhslink.cn/o/61PXFqN9Qp7","who":"帅山姆先生在中国","text":"老外对中国火锅的开发不足1%…这都能吃?!","en":"Foreigners have explored less than 1% of Chinese hot pot… you can eat this?!","words":[["火锅","huǒguō","hot pot"],["开发","kāifā","to develop; to explore"],["不足","bùzú","less than"],["都","dōu","even (这都……)"],["能吃","néng chī","edible; can be eaten"]],"q":{"zh":"「这都能吃？！」表达什么？","en":"What does “这都能吃？！” express?","opts":[["很生气","Anger"],["很吃惊，没想到这个也能吃","Surprise: he didn’t expect this could be eaten"],["很饿","Hunger"]],"ans":1},"task":{"zh":"用「这都能……？！」写一条吃惊的评论。","en":"Write a surprised comment with 「这都能……？！」.","hint":"鸭肠这都能涮？！"}},{"id":"w10","start":"2027-01-04","kind":"标题","kind_en":"Post title","src":"小红书视频","src_en":"Xiaohongshu video","link":"https://xhslink.cn/o/3LT9ykqVcOW","who":"进口马可","text":"老外挑战皮蛋豆腐","en":"A foreigner takes on century egg with tofu","words":[["老外","lǎowài","foreigner (informal)"],["挑战","tiǎozhàn","to challenge; to take on"],["皮蛋","pídàn","century egg"],["豆腐","dòufu","tofu"],["敢","gǎn","to dare"]],"q":{"zh":"为什么吃皮蛋豆腐算「挑战」？","en":"Why is eating century egg with tofu a “challenge”?","opts":[["皮蛋很贵","Century eggs are expensive"],["豆腐很难做","Tofu is hard to make"],["很多外国人觉得皮蛋的样子和味道很奇怪","Many foreigners find century eggs strange in look and taste"]],"ans":2},"task":{"zh":"用「你敢……吗？」问博主一个问题。","en":"Ask the creator a question with 「你敢……吗？」.","hint":"下次你敢吃臭豆腐吗？"}},{"id":"w11","start":"2027-01-11","kind":"标题","kind_en":"Post title","src":"小红书视频","src_en":"Xiaohongshu video","link":"https://xhslink.cn/o/2QrX0tgzOQs","who":"老外顾斯Gus","text":"老外挑战成都腐乳","en":"A foreigner takes on Chengdu fermented tofu","words":[["成都","Chéngdū","Chengdu"],["腐乳","fǔrǔ","fermented tofu"],["菜市场","càishìchǎng","food market"],["第一次","dì yī cì","the first time"],["挑战","tiǎozhàn","to challenge; to take on"]],"q":{"zh":"博主是在哪里买到腐乳的？","en":"Where does the creator get the fermented tofu?","opts":[["成都的菜市场","A food market in Chengdu"],["德国的超市","A German supermarket"],["网上","Online"]],"ans":0},"task":{"zh":"用「第一次……」写一条评论，说说你第一次吃中国菜的感觉。","en":"Write a comment with 「第一次……」 about the first time you ate a Chinese dish.","hint":"我第一次吃腐乳的时候也觉得很咸！"}},{"id":"w12","start":"2027-01-18","kind":"标题","kind_en":"Post title","src":"小红书视频","src_en":"Xiaohongshu video","link":"https://xhslink.cn/o/AEwAGiaIXl2","who":"德国人Leo乐柏说","text":"外国人第三次挑战螺狮粉~辣到模糊？","en":"A foreigner’s third try at luosifen: so spicy it’s blurry?","words":[["第三次","dì sān cì","the third time"],["螺蛳粉","luósīfěn","river-snail rice noodles (written 螺狮粉 in the title)"],["辣","là","spicy"],["模糊","móhu","blurry"],["挑战","tiǎozhàn","to challenge; to take on"]],"q":{"zh":"「辣到模糊」是什么意思？","en":"What does “辣到模糊” mean?","opts":[["一点都不辣","Not spicy at all"],["辣得眼睛都看不清了","So spicy his eyes can’t see clearly"],["粉很模糊","The noodles are blurry"]],"ans":1},"task":{"zh":"用「……到……」写一条夸张的评论。","en":"Write an exaggerated comment with 「……到……」.","hint":"我看着都辣到流眼泪了！"}},{"id":"w13","start":"2027-01-25","kind":"标题","kind_en":"Post title","src":"小红书视频","src_en":"Xiaohongshu video","link":"https://xhslink.cn/o/4Gw5NA3cCrk","who":"小马逛吃","text":"在国外太想吃包子了，一口气做50个","en":"Missing baozi so much abroad, I made 50 in one go","words":[["国外","guówài","abroad"],["太……了","tài … le","too …; so …"],["想","xiǎng","to miss; to want"],["包子","bāozi","steamed bun"],["一口气","yīkǒuqì","in one go"]],"q":{"zh":"「一口气做50个」是什么意思？","en":"What does “一口气做50个” mean?","opts":[["不停地、一次做了50个","Made 50 at one stretch"],["用50口气做","Made them with 50 breaths"],["做了50天","Spent 50 days making them"]],"ans":0},"task":{"zh":"用「太想……了」写一条评论。","en":"Write a comment with 「太想……了」.","hint":"看完我也太想吃包子了！"}},{"id":"w14","start":"2027-02-01","kind":"标题","kind_en":"Post title","src":"小红书视频","src_en":"Xiaohongshu video","link":"https://xhslink.cn/o/1CPffrEeKuA","who":"北大留子盖文儿","text":"俩外国帅哥挑战女巫的毒药","en":"Two handsome foreign guys take on the witch’s poison","words":[["俩","liǎ","two (informal)"],["帅哥","shuàigē","handsome guy"],["女巫","nǚwū","witch"],["毒药","dúyào","poison"],["挑战","tiǎozhàn","to challenge; to take on"]],"q":{"zh":"标题里的「俩」是什么意思？","en":"What does “俩” mean in the title?","opts":[["很多","Many"],["一个","One"],["两个","Two"]],"ans":2},"task":{"zh":"用「你们俩」写一条评论。","en":"Write a comment with 「你们俩」.","hint":"你们俩谁吃到「毒药」了？"}},{"id":"w15","start":"2027-02-08","kind":"标题","kind_en":"Post title","src":"小红书视频","src_en":"Xiaohongshu video","link":"https://xhslink.cn/o/2R6GPrPGAWs","who":"保保熊","text":"挑战第一次在中国开车！","en":"Challenge: driving in China for the first time!","words":[["挑战","tiǎozhàn","challenge"],["第一次","dì yī cì","the first time"],["开车","kāichē","to drive"],["紧张","jǐnzhāng","nervous"],["比","bǐ","than (comparison)"]],"q":{"zh":"他挑战的是什么？","en":"What is his challenge?","opts":[["第一次坐地铁","Riding the subway for the first time"],["第一次在中国开车","Driving in China for the first time"],["第一次学开车","Learning to drive for the first time"]],"ans":1},"task":{"zh":"用「比」写一条评论：在中国开车和在你的国家开车，哪个难？","en":"Write a comment with 「比」: is driving harder in China or in your country?","hint":"我觉得在中国开车比在美国难！"}},{"id":"w16","start":"2027-02-15","kind":"标题","kind_en":"Post title","src":"小红书视频","src_en":"Xiaohongshu video","link":"https://xhslink.cn/o/6qiGhUv741B","who":"Alexx雷","text":"上海把意大利人带回家了？！","en":"Shanghai brought the Italian home?!","words":[["上海","Shànghǎi","Shanghai"],["意大利人","Yìdàlìrén","Italian (person)"],["带","dài","to bring; to take"],["回家","huí jiā","to go home"],["想家","xiǎng jiā","to be homesick"]],"q":{"zh":"博主的挑战是什么？","en":"What is the creator’s challenge?","opts":[["不坐飞机，在上海找到回家的感觉","Find the feeling of home in Shanghai without flying"],["在上海找工作","Find a job in Shanghai"],["带朋友回意大利","Take a friend back to Italy"]],"ans":0},"task":{"zh":"用「……让我想家了」写一条评论。","en":"Write a comment with 「……让我想家了」.","hint":"这碗面让我也想家了！"}},{"id":"w17","start":"2027-02-22","kind":"标题","kind_en":"Post title","src":"小红书视频","src_en":"Xiaohongshu video","link":"https://xhslink.cn/o/1ojRNwGZTgs","who":"阿菊Addy","text":"缓解经痛都那么千奇百怪吗？","en":"Are ways to ease period pain really that strange?","words":[["缓解","huǎnjiě","to ease; to relieve"],["经痛","jīngtòng","period pain"],["千奇百怪","qiānqí-bǎiguài","all kinds of strange things"],["那么","nàme","so; that"],["方法","fāngfǎ","method"]],"q":{"zh":"「千奇百怪」是什么意思？","en":"What does “千奇百怪” mean?","opts":[["很便宜","Very cheap"],["各种各样、很奇怪","All sorts of strange things"],["很好用","Very useful"]],"ans":1},"task":{"zh":"用「千奇百怪」写一条评论。","en":"Write a comment with 「千奇百怪」.","hint":"中国的小妙招真是千奇百怪！"}}],"videos":[{"id":"v2","draft":true,"title":"示例：这里写视频标题","creator":"博主名字","link":"","intro":"一句话介绍这条视频：谁、挑战什么。","intro_en":"One line about the video: who, and what the challenge is.","lines":[{"sp":"博主","zh":"今天我挑战一天只说中文。","en":"Today I'm challenging myself to speak only Chinese for a day."},{"sp":"博主","zh":"你们觉得我能坚持到晚上吗？","en":"Do you think I can last until tonight?"}],"words":[["挑战","tiǎozhàn","challenge; to challenge"],["坚持","jiānchí","to keep going; to persist"]],"patterns":[{"zh":"你们觉得……吗？","en":"Do you think …?","note":"用问题结尾，邀请观众评论。","note_en":"End with a question to invite comments.","ex":"你们觉得我能坚持到晚上吗？","ex_en":"Do you think I can last until tonight?"}],"questions":[{"type":"genre","zh":"他挑战的是什么？","en":"What is the challenge?","opts":[["一天只说中文","Speak only Chinese for a day"],["一天不吃饭","Not eat for a day"],["一天不用手机","No phone for a day"]],"ans":0,"why":"开头就说清楚了挑战是什么，这是「挑战设定」。","why_en":"He states the challenge at the start: that's the Challenge stage."},{"type":"genre","zh":"和铁蛋的视频比，哪里不一样？","en":"How is it different from Tyler's video?","opts":[["没有「引出话题」，直接开始挑战","No premise; it starts with the challenge"],["没有结果","No result"],["一模一样","Exactly the same"]],"ans":0,"why":"阶段可以省略：这条视频直接从挑战开始。","why_en":"Stages can be skipped: this one starts right at the challenge."}]},{"id":"mv-dayoubian","title":"老铁们，这大油边味道舒适挺带派，但是别轻易挑战呐！","creator":"罗杰老外不太外","link":"https://xhslink.cn/o/AaJVkFxlQF1","intro":"外国博主用东北话挑战吃东北大油边。","intro_en":"A foreign creator takes on Northeastern fried pork, speaking the Northeastern dialect.","think":"看的时候想一想：这条视频有哪几步？和精讲视频相比，少了哪一步、多了哪一步？","think_en":"While you watch, think: what steps does this video have? Compared with the in-depth video, which step is missing, and which is added?","questions":[{"type":"genre","zh":"这条视频挑战的是什么？","en":"What does this video challenge?","opts":[["吃的东西","Food"],["外表和打扮","Looks and dress"],["说话和语言","Speaking and language"],["钱或规则","Money or a rule"],["第一次体验","A first-time experience"],["动手做或技能","Making something or a skill"]],"ans":0,"why":"这条视频检验的是：博主吃不吃得惯。吃是挑战类视频里最常见的一种。","why_en":"It tests whether the creator can handle the food. Food is the most common kind of challenge."}],"topic":"food"},{"id":"mv-majiang","title":"老外第一次打麻将！竟然还赢啦！","creator":"丹妞在中国","link":"https://xhslink.cn/o/3kW0G35yixM","intro":"俄罗斯博主第一次和中国朋友打麻将。","intro_en":"A Russian creator plays mahjong with Chinese friends for the first time.","think":"看的时候想一想：这条视频有哪几步？和精讲视频相比，少了哪一步、多了哪一步？","think_en":"While you watch, think: what steps does this video have? Compared with the in-depth video, which step is missing, and which is added?","questions":[{"type":"genre","zh":"这条视频挑战的是什么？","en":"What does this video challenge?","opts":[["吃的东西","Food"],["外表和打扮","Looks and dress"],["说话和语言","Speaking and language"],["钱或规则","Money or a rule"],["第一次体验","A first-time experience"],["动手做或技能","Making something or a skill"]],"ans":4,"why":"这条视频检验的是：第一次做一件事，能不能上手。","why_en":"It tests whether the creator can manage something for the first time."}],"topic":"life"},{"id":"mv-kapianji","title":"卡片机挑战 你的城市出片吗？","creator":"曹操来了","link":"https://xhslink.cn/o/7t21zgTP0iF","intro":"博主用一台卡片机拍自己的城市，看看出不出片。","intro_en":"The creator shoots his own city with a compact camera to see if it looks good in photos.","think":"看的时候想一想：这条视频有哪几步？和精讲视频相比，少了哪一步、多了哪一步？","think_en":"While you watch, think: what steps does this video have? Compared with the in-depth video, which step is missing, and which is added?","questions":[{"type":"genre","zh":"这条视频挑战的是什么？","en":"What does this video challenge?","opts":[["吃的东西","Food"],["外表和打扮","Looks and dress"],["说话和语言","Speaking and language"],["钱或规则","Money or a rule"],["第一次体验","A first-time experience"],["动手做或技能","Making something or a skill"]],"ans":5,"why":"这条视频检验的是：博主能不能做成一件需要动手或技能的事。","why_en":"It tests whether the creator can make or do something that takes skill."}],"topic":"life"},{"id":"mv-suiji","title":"荷兰人《随机金额吃零食》挑战！","creator":"Finn","link":"https://xhslink.cn/o/4irf17jAvk9","intro":"荷兰博主抽到 100 块，在超市买零食。","intro_en":"A Dutch creator draws 100 yuan and buys snacks at a supermarket.","think":"看的时候想一想：这条视频有哪几步？和精讲视频相比，少了哪一步、多了哪一步？","think_en":"While you watch, think: what steps does this video have? Compared with the in-depth video, which step is missing, and which is added?","questions":[{"type":"genre","zh":"这条视频挑战的是什么？","en":"What does this video challenge?","opts":[["吃的东西","Food"],["外表和打扮","Looks and dress"],["说话和语言","Speaking and language"],["钱或规则","Money or a rule"],["第一次体验","A first-time experience"],["动手做或技能","Making something or a skill"]],"ans":3,"why":"这条视频先定一个规则（比如钱数），再看在这个规则里能做到什么。","why_en":"It sets a rule (such as a budget) and sees what can be done within it."}],"topic":"food"},{"id":"mv-huoguo","title":"老外对中国火锅的开发不足1%…这都能吃?!","creator":"帅山姆先生在中国","link":"https://xhslink.cn/o/61PXFqN9Qp7","intro":"在北京的外国博主挑战吃火锅里不常见的食材。","intro_en":"A foreign creator in Beijing tries uncommon hot pot ingredients.","think":"看的时候想一想：这条视频有哪几步？和精讲视频相比，少了哪一步、多了哪一步？","think_en":"While you watch, think: what steps does this video have? Compared with the in-depth video, which step is missing, and which is added?","questions":[{"type":"genre","zh":"这条视频挑战的是什么？","en":"What does this video challenge?","opts":[["吃的东西","Food"],["外表和打扮","Looks and dress"],["说话和语言","Speaking and language"],["钱或规则","Money or a rule"],["第一次体验","A first-time experience"],["动手做或技能","Making something or a skill"]],"ans":0,"why":"这条视频检验的是：博主吃不吃得惯。吃是挑战类视频里最常见的一种。","why_en":"It tests whether the creator can handle the food. Food is the most common kind of challenge."}],"topic":"food"},{"id":"mv-pidan","title":"老外挑战皮蛋豆腐","creator":"进口马可","link":"https://xhslink.cn/o/3LT9ykqVcOW","intro":"外国博主挑战吃皮蛋豆腐。","intro_en":"A foreign creator takes on preserved egg with tofu.","think":"看的时候想一想：这条视频有哪几步？和精讲视频相比，少了哪一步、多了哪一步？","think_en":"While you watch, think: what steps does this video have? Compared with the in-depth video, which step is missing, and which is added?","questions":[{"type":"genre","zh":"这条视频挑战的是什么？","en":"What does this video challenge?","opts":[["吃的东西","Food"],["外表和打扮","Looks and dress"],["说话和语言","Speaking and language"],["钱或规则","Money or a rule"],["第一次体验","A first-time experience"],["动手做或技能","Making something or a skill"]],"ans":0,"why":"这条视频检验的是：博主吃不吃得惯。吃是挑战类视频里最常见的一种。","why_en":"It tests whether the creator can handle the food. Food is the most common kind of challenge."}],"topic":"food"},{"id":"mv-furu","title":"老外挑战成都腐乳","creator":"老外顾斯Gus","link":"https://xhslink.cn/o/2QrX0tgzOQs","intro":"波兰博主逛成都菜市场，第一次吃豆腐乳。","intro_en":"A Polish creator visits a Chengdu market and tries fermented tofu for the first time.","think":"看的时候想一想：这条视频有哪几步？和精讲视频相比，少了哪一步、多了哪一步？","think_en":"While you watch, think: what steps does this video have? Compared with the in-depth video, which step is missing, and which is added?","questions":[{"type":"genre","zh":"这条视频挑战的是什么？","en":"What does this video challenge?","opts":[["吃的东西","Food"],["外表和打扮","Looks and dress"],["说话和语言","Speaking and language"],["钱或规则","Money or a rule"],["第一次体验","A first-time experience"],["动手做或技能","Making something or a skill"]],"ans":0,"why":"这条视频检验的是：博主吃不吃得惯。吃是挑战类视频里最常见的一种。","why_en":"It tests whether the creator can handle the food. Food is the most common kind of challenge."}],"topic":"food"},{"id":"mv-luosifen","title":"外国人第三次挑战螺狮粉~辣到模糊？","creator":"德国人Leo乐柏说","link":"https://xhslink.cn/o/AEwAGiaIXl2","intro":"德国博主第三次挑战吃螺蛳粉。","intro_en":"A German creator takes on river snail noodles for the third time.","think":"看的时候想一想：这条视频有哪几步？和精讲视频相比，少了哪一步、多了哪一步？","think_en":"While you watch, think: what steps does this video have? Compared with the in-depth video, which step is missing, and which is added?","questions":[{"type":"genre","zh":"这条视频挑战的是什么？","en":"What does this video challenge?","opts":[["吃的东西","Food"],["外表和打扮","Looks and dress"],["说话和语言","Speaking and language"],["钱或规则","Money or a rule"],["第一次体验","A first-time experience"],["动手做或技能","Making something or a skill"]],"ans":0,"why":"这条视频检验的是：博主吃不吃得惯。吃是挑战类视频里最常见的一种。","why_en":"It tests whether the creator can handle the food. Food is the most common kind of challenge."}],"topic":"food"},{"id":"mv-baozi","title":"在国外太想吃包子了，一口气做50个","creator":"小马逛吃","link":"https://xhslink.cn/o/4Gw5NA3cCrk","intro":"博主在国外太想吃包子，挑战一口气做 50 个。","intro_en":"Missing baozi abroad, the creator challenges himself to make 50 at once.","think":"看的时候想一想：这条视频有哪几步？和精讲视频相比，少了哪一步、多了哪一步？","think_en":"While you watch, think: what steps does this video have? Compared with the in-depth video, which step is missing, and which is added?","questions":[{"type":"genre","zh":"这条视频挑战的是什么？","en":"What does this video challenge?","opts":[["吃的东西","Food"],["外表和打扮","Looks and dress"],["说话和语言","Speaking and language"],["钱或规则","Money or a rule"],["第一次体验","A first-time experience"],["动手做或技能","Making something or a skill"]],"ans":5,"why":"这条视频检验的是：博主能不能做成一件需要动手或技能的事。","why_en":"It tests whether the creator can make or do something that takes skill."}],"topic":"food"},{"id":"mv-nvwu","title":"俩外国帅哥挑战女巫的毒药","creator":"北大留子盖文儿","link":"https://xhslink.cn/o/1CPffrEeKuA","intro":"博主带德国朋友玩「女巫的毒药」游戏。","intro_en":"The creator plays the “witch’s poison” game with a German friend.","think":"看的时候想一想：这条视频有哪几步？和精讲视频相比，少了哪一步、多了哪一步？","think_en":"While you watch, think: what steps does this video have? Compared with the in-depth video, which step is missing, and which is added?","questions":[{"type":"genre","zh":"这条视频挑战的是什么？","en":"What does this video challenge?","opts":[["吃的东西","Food"],["外表和打扮","Looks and dress"],["说话和语言","Speaking and language"],["钱或规则","Money or a rule"],["第一次体验","A first-time experience"],["动手做或技能","Making something or a skill"]],"ans":0,"why":"这条视频检验的是：博主吃不吃得惯。吃是挑战类视频里最常见的一种。","why_en":"It tests whether the creator can handle the food. Food is the most common kind of challenge."}],"topic":"food"},{"id":"mv-kaiche","title":"挑战第一次在中国开车！","creator":"保保熊","link":"https://xhslink.cn/o/2R6GPrPGAWs","intro":"博主第一次在中国开车。","intro_en":"The creator drives in China for the first time.","think":"看的时候想一想：这条视频有哪几步？和精讲视频相比，少了哪一步、多了哪一步？","think_en":"While you watch, think: what steps does this video have? Compared with the in-depth video, which step is missing, and which is added?","questions":[{"type":"genre","zh":"这条视频挑战的是什么？","en":"What does this video challenge?","opts":[["吃的东西","Food"],["外表和打扮","Looks and dress"],["说话和语言","Speaking and language"],["钱或规则","Money or a rule"],["第一次体验","A first-time experience"],["动手做或技能","Making something or a skill"]],"ans":4,"why":"这条视频检验的是：第一次做一件事，能不能上手。","why_en":"It tests whether the creator can manage something for the first time."}],"topic":"life"},{"id":"mv-yidali","title":"上海把意大利人带回家了？！","creator":"Alexx雷","link":"https://xhslink.cn/o/6qiGhUv741B","intro":"意大利博主挑战：不坐飞机，在上海找到回家的感觉。","intro_en":"An Italian creator tries to feel at home in Shanghai without flying home.","think":"看的时候想一想：这条视频有哪几步？和精讲视频相比，少了哪一步、多了哪一步？","think_en":"While you watch, think: what steps does this video have? Compared with the in-depth video, which step is missing, and which is added?","questions":[{"type":"genre","zh":"这条视频挑战的是什么？","en":"What does this video challenge?","opts":[["吃的东西","Food"],["外表和打扮","Looks and dress"],["说话和语言","Speaking and language"],["钱或规则","Money or a rule"],["第一次体验","A first-time experience"],["动手做或技能","Making something or a skill"]],"ans":4,"why":"这条视频检验的是：第一次做一件事，能不能上手。","why_en":"It tests whether the creator can manage something for the first time."}],"topic":"life"},{"id":"mv-jingtong","title":"缓解经痛都那么千奇百怪吗？","creator":"阿菊Addy","link":"https://xhslink.cn/o/1ojRNwGZTgs","intro":"博主挑战试一试中式缓解经痛的方法。","intro_en":"The creator tries Chinese ways to ease period pain.","think":"看的时候想一想：这条视频有哪几步？和精讲视频相比，少了哪一步、多了哪一步？","think_en":"While you watch, think: what steps does this video have? Compared with the in-depth video, which step is missing, and which is added?","questions":[{"type":"genre","zh":"这条视频挑战的是什么？","en":"What does this video challenge?","opts":[["吃的东西","Food"],["外表和打扮","Looks and dress"],["说话和语言","Speaking and language"],["钱或规则","Money or a rule"],["第一次体验","A first-time experience"],["动手做或技能","Making something or a skill"]],"ans":4,"why":"这条视频检验的是：第一次做一件事，能不能上手。","why_en":"It tests whether the creator can manage something for the first time."}],"topic":"custom"}],"challenges":[{"id":"c1","start":"2026-11-02","e":"👀","zh":"在小红书上关注一位中国博主，看完他最新的一条笔记。","en":"Follow a Chinese creator on Xiaohongshu and read their latest note."},{"id":"c2","start":"2026-11-09","e":"❤️","zh":"给一条你喜欢的笔记点赞、收藏，再留一条中文评论。","en":"Like and save a note you enjoy, then leave a comment in Chinese."},{"id":"c3","start":"2026-11-16","e":"🔍","zh":"在小红书搜「挑战」，找一条挑战类视频，说说它有哪几个阶段。","en":"Search 「挑战」 on Xiaohongshu, find a challenge video and name its stages."},{"id":"c4","start":"2026-11-23","e":"💬","zh":"在一条真实的笔记下面，用「挺……的」或「更……了」写一条评论。","en":"Under a real note, write a comment using 「挺……的」 or 「更……了」."}],"audioPack":{"f":{"我是在中国待了17年的":[0,17136],"老内铁蛋。":[17136,10512],"说话跟本地大爷大妈似的。":[27648,18144],"不看我这一头黄毛":[45792,12960],"根本听不出来我是个老外":[58752,17568],"行，今天我就把这黄毛整黑。":[76320,20448],"看看你们到底骗没骗我。":[96768,17712],"小助手上线。":[114480,11952],"我等了十七年这事。":[126432,13824],"你等了十七年":[140256,11952],"我等这一刻也等好久了！":[152208,16560],"真凉。":[168768,11232],"扎头皮。":[180000,11232],"不一样了哈。":[191232,11232],"是不是":[202464,11232],"还是黑色比较有立体感？":[213696,16992],"是的。":[230688,11232],"辛苦了老婆。":[241920,11376],"好认真工作。":[253296,11232],"我的钱都在你那。":[264528,12528],"你也有点零花。":[277056,11376],"你看":[288432,11232],"文化上也是":[299664,11520],"妻管严呐！":[311184,11232],"挺好的。":[322416,11232],"还没完事儿呢。":[333648,11232],"办事办全套。":[344880,11376],"往前看别跑。":[356256,11520],"眼皮咬合力堪比鳄鱼":[367776,17280],"你别使劲闭":[385056,11232],"我越给你扒你越……":[396288,11952],"睁睁睁往下看。":[408240,12672],"天哪。":[420912,11232],"这不可能。":[432144,11232],"觉得你这把要成功了，":[443376,14112],"别闭别闭":[457488,11376],"wow good job！":[468864,11232],"咱看看两只眼睛的区别。":[480096,16992],"哇～":[497088,11232],"孩子们来了。":[508320,11232],"谁？":[519552,11232],"谁说你俩好看？":[530784,12384],"不像。":[543168,11232],"更像美国人。":[554400,11232],"我本来在后面没看到脸，":[565632,16272],"还寻思什么":[581904,11232],"有什么别的外国人。":[593136,13104],"哈哈哈哈哈……":[606240,11232],"告诉我":[617472,11232],"我想买点菜。":[628704,11232],"我不认识你。":[639936,11232],"哈哈哈哈哈。我在老远觉着是。":[651168,22752],"这么越往这走越感觉像。":[673920,16992],"我看俺妈这样":[690912,11664],"戴眼镜挺像的。":[702576,12528],"是不是？":[715104,11232],"这脸型就是太白了。":[726336,14400],"对。":[740736,11232],"俏白俏白的！":[751968,11232],"挑战一个星期，只能嗦粉。":[763200,18720],"因为定居广西，就得嗦粉。":[781920,18432],"哦，对了，包括那种粉。":[800352,18288],"我还没有掌握嗦粉的精髓。":[818640,16272],"我加油尝尝各种各样的粉。":[834912,17424],"第一天，卷筒粉。":[852336,14544],"很有意思的特色粉。":[866880,13680],"一天吃三顿可以吧？":[880560,13824],"反正你不见腻，你就可以吃三顿的。":[894384,21456],"早午晚饭都可以吃，粉店他都不会关门的。":[915840,24480],"我要了一个玉米肉的，一个豆角肉的。":[940320,22032],"这个东西算嗦吗？":[962352,12528],"第一天就挑战嗦那么粗的。":[974880,16416],"我嗦了吗？":[991296,11232],"嗦粉失败。":[1002528,11232],"嗦了一点啊！":[1013760,11232],"很好吃。":[1024992,11232],"第二天，生榨粉。":[1036224,14400],"我这是第一次吃，听说特别酸。":[1050624,21168],"酸的窝，你吃过吗？":[1071792,14112],"酸的？？":[1085904,11232],"本身就是酸的。":[1097136,11664],"就是那个味道，那种发酵的味道。":[1108800,21600],"嗯，这个不错啊。":[1130400,12960],"有一点酸的，但是我特别能接受。":[1143360,21168],"第三天了，我们继续好好嗦。":[1164528,18864],"哇，好辣！这是微辣吗？":[1183392,21456],"老友其实我都搞不清楚，它里面都有什么样的东西。":[1204848,28512],"但是我吃得少的原因，就是因为我老婆总是吓我。":[1233360,31824],"酸笋在你最讨厌的排行榜排第几啊？":[1265184,23472],"第一。":[1288656,11232],"吃完了。没有生榨粉好吃，但是还可以。":[1299888,28944],"听说第一口怀疑人生，第二口有点意思，然后第三口就是完了，上瘾了。":[1328832,41472],"但是我才不信，自己体验一下再说。":[1370304,22320],"这个是不是不加酸笋就会被嫌弃？":[1392624,21312],"我不怕，因为比利时人法国人也吃螺，甚至吃蜗牛。":[1413936,31536],"一点都不臭啊！我是不是感冒了？":[1445472,22896],"怎么一点都不臭啊？我听说很臭的。":[1468368,24336],"臭什么？？":[1492704,11232],"你觉得好吃吗？":[1503936,11664],"好吃啊。":[1515600,11232],"老友粉比这个可怕。":[1526832,14400],"螺蛳粉的味道我能给8.5/10。":[1541232,22032],"但是，有一说一啊，我刚才上厕所了。":[1563264,23904],"可能这就是传说中的螺蛳粉味。":[1587168,19584],"第五天我们继续吃。":[1606752,14976],"正好今天可以吃带汤的，因为这几天胃要休息一下。":[1621728,30384],"广西人喝汤是不需要勺子的。":[1652112,19296],"第六天我们吃了玉林牛巴粉。":[1671408,18864],"我无论是嗦粉还是吃面，越宽我就越喜欢。":[1690272,26208],"唯一的缺点就是这个牛巴，嗦两分钟，剔两个小时牙。":[1716480,33408],"第七天吃了炒粉虫，拍个照给我妈妈，吓她一下。":[1749888,29952],"这几天我真的感觉我可以继续吃米粉，因为根本就吃不腻。":[1779840,34128],"都还没吃砂锅粉、烧鸭粉、肠粉、桂林米粉、杀猪粉，还有很多很多粉。":[1813968,45792],"下周再见！":[1859760,11232],"关注我！":[1870992,11232],"嗦粉":[1882224,11232],"定居":[1893456,11232],"精髓":[1904688,11232],"各种各样":[1915920,11232],"特色":[1927152,11232],"腻":[1938384,11232],"发酵":[1949616,11232],"微辣":[1960848,11232],"讨厌":[1972080,11232],"排行榜":[1983312,11232],"怀疑人生":[1994544,11232],"上瘾":[2005776,11232],"嫌弃":[2017008,11232],"甚至":[2028240,11232],"臭":[2039472,11232],"有一说一":[2050704,11232],"缺点":[2061936,11232],"吓":[2073168,11232],"我牙齿都快掉了，它甜到这个程度。":[2084400,21888],"没有比这个更好吃的。":[2106288,14256],"世界上最好吃的东西就是这些。":[2120544,21312],"今天给你们去德国的超市花一百块钱，看一下能买什么呢？":[2141856,33696],"呃，100块钱要先汇到欧元，不然的话这个他不给我们东西。":[2175552,35712],"所以14欧。":[2211264,11376],"这边有德国的蛋糕，非常典型的德国的蛋糕。":[2222640,26784],"但是这个太贵了，一个是在差不多4-5欧左右。":[2249424,29520],"不行，这个太不行。":[2278944,15120],"这个是我家乡的一个特色，只有在这边有啊。":[2294064,25488],"能猜得出来这个是什么呢？我们一会看得到啊。":[2319552,29232],"1.99欧。":[2348784,11232],"德国人最爱的是他们面包上面的黄油，所以黄油不能缺。":[2360016,35280],"这一排全都是黄油。哦～还有猪油！":[2395296,24336],"有一个德国的fleischsalat，肉沙拉这个我从小爱吃。":[2419632,32256],"你们肯定没有吃过。":[2451888,13248],"这边有各种样的芝士，但这个我们就不买，太贵了。":[2465136,30816],"不然的话我们就超标了。":[2495952,16272],"我们在德国是一个爱吃酸奶的一个大国。":[2512224,24048],"一杯一杯的酸奶有各种各样的口味。":[2536272,22608],"德国是巧克力天堂，所以这边所有的巧克力又大又便宜。":[2558880,34416],"你们看，2欧这么大的strawberry cheesecake。":[2593296,25344],"OK呢，我们现在到家了。":[2618640,17568],"然后我们花了11点多一丢丢欧，换成人民币的话86人民币。":[2636208,39744],"那我看第一个才两欧，跟我的小手臂一样大。":[2675952,24624],"你拆开了之后，它里面长这样：饼干、巧克力、草莓酱。":[2700576,35280],"但这个会容易腻，我的牙齿都快掉了，它甜到这个程度。":[2735856,32400],"第二个是我从小特别喜欢的……Maxiking！":[2768256,24624],"它跟图片一模一样。":[2792880,13680],"这个要放到冰箱，因为外面那个巧克力和饼干碎，它是冻起来的。":[2806560,37440],"对我来说童年回忆，没有比这个更好吃的。":[2844000,24480],"第三个，翻译到中文我应该会叫它果冻dongdongduangduang的那种东西。":[2868480,40176],"但是没有水果的那个味道。":[2908656,16416],"香草酱流上去，然后就这样duangduangduang……":[2925072,25488],"它们俩是一个完美的配合。":[2950560,17136],"另外一个是这个：klobmasse，土豆棉签球。":[2967696,27072],"你拿里面的泥把它揉成一个球，这个球像汤圆一样放到白开水。":[2994768,37296],"然后一旦它从地板……从锅底piu～飘在上面的话，你知道它好了。":[3032064,39168],"现在轮到非常典型的一个德国的东西：apfel grieben schmalz。":[3071232,34416],"平时会怎么吃呢？拿这个猪油直接涂在面包上，然后就可以吃。":[3105648,39600],"但是呢我会吃得更好一点：我拿我们的血肠，然后直接放上去啊。":[3145248,37152],"你现在肯定在问为什么它叫血肠，因为它是猪的血做出来。":[3182400,34272],"那个油在你整个嘴巴里面，特别好吃。":[3216672,24480],"下一个是fleischsalat，我们试一下啊，这个直接放到面包上。":[3241152,35136],"德国有什么东西不能放在面包上吗？不，everything is放在面包上。":[3276288,42336],"啊，巨咸。":[3318624,11664],"Last but not least, the milchreis，牛奶做出来的米布丁。":[3330288,31824],"牛奶里面煮开的大米，然后它是一个甜品。":[3362112,25632],"世界上最好吃的东西就是这些，浓郁的樱桃的口味。":[3387744,31536],"OK，我们今天花了100人民币，在超市里面买了我觉得最奇葩的或者最典型的德国的东西。":[3419280,52560],"如果你们很喜欢的话记得评论。":[3471840,19440],"OK溜了，mua，拜拜！":[3491280,17856],"超市":[3509136,11232],"欧元":[3520368,11232],"典型":[3531600,11232],"家乡":[3542832,11232],"黄油":[3554064,11232],"芝士":[3565296,11232],"超标":[3576528,11232],"酸奶":[3587760,11232],"口味":[3598992,11232],"天堂":[3610224,11232],"便宜":[3621456,11232],"童年":[3632688,11232],"回忆":[3643920,11232],"配合":[3655152,11232],"血肠":[3666384,11232],"咸":[3677616,11232],"甜品":[3688848,11232],"奇葩":[3700080,11232],"一周":[3711312,11232],"受得了":[3722544,11232],"逛":[3733776,11232],"物价":[3745008,11232],"离谱":[3756240,11232],"老铁":[3767472,11232],"味道":[3778704,11232],"舒适":[3789936,11232],"带派":[3801168,11232],"轻易":[3812400,11232],"打麻将":[3823632,11232],"赢":[3834864,11232],"卡片机":[3846096,11232],"城市":[3857328,11232],"出片":[3868560,11232],"拍照":[3879792,11232],"荷兰人":[3891024,11232],"金额":[3902256,11232],"零食":[3913488,11232],"火锅":[3924720,11232],"开发":[3935952,11232],"能吃":[3947184,11232],"皮蛋":[3958416,11232],"豆腐":[3969648,11232],"成都":[3980880,11232],"腐乳":[3992112,11232],"菜市场":[4003344,11232],"第三次":[4014576,11232],"螺蛳粉":[4025808,11232],"辣":[4037040,11232],"模糊":[4048272,11232],"国外":[4059504,11232],"太……了":[4070736,11232],"包子":[4081968,11232],"一口气":[4093200,11232],"帅哥":[4104432,11232],"女巫":[4115664,11232],"毒药":[4126896,11232],"开车":[4138128,11232],"紧张":[4149360,11232],"上海":[4160592,11232],"意大利人":[4171824,11232],"回家":[4183056,11232],"想家":[4194288,11232],"缓解":[4205520,11232],"经痛":[4216752,11232],"千奇百怪":[4227984,11664],"那么":[4239648,11232],"方法":[4250880,11232],"一周只嗦粉，外国人受得了吗？":[4262112,21024],"用100人民币逛德国超市，物价便宜到离谱？":[4283136,29664],"老铁们，这大油边味道舒适挺带派，但是别轻易挑战呐！":[4312800,34416],"老外第一次打麻将！竟然还赢啦！":[4347216,23616],"卡片机挑战 你的城市出片吗？":[4370832,20880],"荷兰人《随机金额吃零食》挑战！":[4391712,21600],"老外对中国火锅的开发不足1%…这都能吃?!":[4413312,31536],"老外挑战皮蛋豆腐":[4444848,15408],"老外挑战成都腐乳":[4460256,15264],"外国人第三次挑战螺狮粉~辣到模糊？":[4475520,23472],"在国外太想吃包子了，一口气做50个":[4498992,25200],"俩外国帅哥挑战女巫的毒药":[4524192,20592],"挑战第一次在中国开车！":[4544784,16992],"上海把意大利人带回家了？！":[4561776,17712],"缓解经痛都那么千奇百怪吗？":[4579488,19584]},"m":{"我是在中国待了17年的":[4599072,16128],"老内铁蛋。":[4615200,11232],"说话跟本地大爷大妈似的。":[4626432,17136],"不看我这一头黄毛":[4643568,12960],"根本听不出来我是个老外":[4656528,16416],"行，今天我就把这黄毛整黑。":[4672944,17856],"看看你们到底骗没骗我。":[4690800,16272],"小助手上线。":[4707072,11232],"我等了十七年这事。":[4718304,13104],"你等了十七年":[4731408,11232],"我等这一刻也等好久了！":[4742640,15552],"真凉。":[4758192,11232],"扎头皮。":[4769424,11232],"不一样了哈。":[4780656,11232],"是不是":[4791888,11232],"还是黑色比较有立体感？":[4803120,15696],"是的。":[4818816,11232],"辛苦了老婆。":[4830048,11232],"好认真工作。":[4841280,11232],"我的钱都在你那。":[4852512,11952],"你也有点零花。":[4864464,11232],"你看":[4875696,11232],"文化上也是":[4886928,11232],"妻管严呐！":[4898160,11232],"挺好的。":[4909392,11232],"还没完事儿呢。":[4920624,11232],"办事办全套。":[4931856,11232],"往前看别跑。":[4943088,11520],"眼皮咬合力堪比鳄鱼":[4954608,15984],"你别使劲闭":[4970592,11232],"我越给你扒你越……":[4981824,11376],"睁睁睁往下看。":[4993200,11664],"天哪。":[5004864,11232],"这不可能。":[5016096,11232],"觉得你这把要成功了，":[5027328,13824],"别闭别闭":[5041152,11232],"wow good job！":[5052384,11232],"咱看看两只眼睛的区别。":[5063616,16416],"哇～":[5080032,11232],"孩子们来了。":[5091264,11232],"谁？":[5102496,11232],"谁说你俩好看？":[5113728,11232],"不像。":[5124960,11232],"更像美国人。":[5136192,11232],"我本来在后面没看到脸，":[5147424,15120],"还寻思什么":[5162544,11232],"有什么别的外国人。":[5173776,12096],"哈哈哈哈哈……":[5185872,11232],"告诉我":[5197104,11232],"我想买点菜。":[5208336,11232],"我不认识你。":[5219568,11232],"哈哈哈哈哈。我在老远觉着是。":[5230800,20880],"这么越往这走越感觉像。":[5251680,17280],"我看俺妈这样":[5268960,11376],"戴眼镜挺像的。":[5280336,11808],"是不是？":[5292144,11232],"这脸型就是太白了。":[5303376,14112],"对。":[5317488,11232],"俏白俏白的！":[5328720,11232],"挑战一个星期，只能嗦粉。":[5339952,17712],"因为定居广西，就得嗦粉。":[5357664,17136],"哦，对了，包括那种粉。":[5374800,17136],"我还没有掌握嗦粉的精髓。":[5391936,16128],"我加油尝尝各种各样的粉。":[5408064,16992],"第一天，卷筒粉。":[5425056,12960],"很有意思的特色粉。":[5438016,12960],"一天吃三顿可以吧？":[5450976,12960],"反正你不见腻，你就可以吃三顿的。":[5463936,19008],"早午晚饭都可以吃，粉店他都不会关门的。":[5482944,23760],"我要了一个玉米肉的，一个豆角肉的。":[5506704,19584],"这个东西算嗦吗？":[5526288,12960],"第一天就挑战嗦那么粗的。":[5539248,16416],"我嗦了吗？":[5555664,11232],"嗦粉失败。":[5566896,11232],"嗦了一点啊！":[5578128,9360],"很好吃。":[5587488,11232],"第二天，生榨粉。":[5598720,12960],"我这是第一次吃，听说特别酸。":[5611680,18720],"酸的窝，你吃过吗？":[5630400,13536],"酸的？？":[5643936,11232],"本身就是酸的。":[5655168,11376],"就是那个味道，那种发酵的味道。":[5666544,18864],"嗯，这个不错啊。":[5685408,11376],"有一点酸的，但是我特别能接受。":[5696784,18576],"第三天了，我们继续好好嗦。":[5715360,16704],"哇，好辣！这是微辣吗？":[5732064,19584],"老友其实我都搞不清楚，它里面都有什么样的东西。":[5751648,25920],"但是我吃得少的原因，就是因为我老婆总是吓我。":[5777568,28512],"酸笋在你最讨厌的排行榜排第几啊？":[5806080,22032],"第一。":[5828112,11232],"吃完了。没有生榨粉好吃，但是还可以。":[5839344,25776],"听说第一口怀疑人生，第二口有点意思，然后第三口就是完了，上瘾了。":[5865120,38304],"但是我才不信，自己体验一下再说。":[5903424,21168],"这个是不是不加酸笋就会被嫌弃？":[5924592,20592],"我不怕，因为比利时人法国人也吃螺，甚至吃蜗牛。":[5945184,27792],"一点都不臭啊！我是不是感冒了？":[5972976,21744],"怎么一点都不臭啊？我听说很臭的。":[5994720,22752],"臭什么？？":[6017472,11232],"你觉得好吃吗？":[6028704,11232],"好吃啊。":[6039936,11232],"老友粉比这个可怕。":[6051168,13104],"螺蛳粉的味道我能给8.5/10。":[6064272,19728],"但是，有一说一啊，我刚才上厕所了。":[6084000,21888],"可能这就是传说中的螺蛳粉味。":[6105888,19008],"第五天我们继续吃。":[6124896,13536],"正好今天可以吃带汤的，因为这几天胃要休息一下。":[6138432,27072],"广西人喝汤是不需要勺子的。":[6165504,17136],"第六天我们吃了玉林牛巴粉。":[6182640,17712],"我无论是嗦粉还是吃面，越宽我就越喜欢。":[6200352,25056],"唯一的缺点就是这个牛巴，嗦两分钟，剔两个小时牙。":[6225408,30096],"第七天吃了炒粉虫，拍个照给我妈妈，吓她一下。":[6255504,26784],"这几天我真的感觉我可以继续吃米粉，因为根本就吃不腻。":[6282288,32400],"都还没吃砂锅粉、烧鸭粉、肠粉、桂林米粉、杀猪粉，还有很多很多粉。":[6314688,42768],"下周再见！":[6357456,11232],"关注我！":[6368688,11232],"嗦粉":[6379920,11232],"定居":[6391152,11232],"精髓":[6402384,11232],"各种各样":[6413616,11232],"特色":[6424848,11232],"腻":[6436080,11232],"发酵":[6447312,11232],"微辣":[6458544,11232],"讨厌":[6469776,11232],"排行榜":[6481008,11232],"怀疑人生":[6492240,11232],"上瘾":[6503472,11232],"嫌弃":[6514704,11232],"甚至":[6525936,11232],"臭":[6537168,11232],"有一说一":[6548400,11232],"缺点":[6559632,11232],"吓":[6570864,11232],"我牙齿都快掉了，它甜到这个程度。":[6582096,21024],"没有比这个更好吃的。":[6603120,13104],"世界上最好吃的东西就是这些。":[6616224,19008],"今天给你们去德国的超市花一百块钱，看一下能买什么呢？":[6635232,30672],"呃，100块钱要先汇到欧元，不然的话这个他不给我们东西。":[6665904,32832],"所以14欧。":[6698736,11232],"这边有德国的蛋糕，非常典型的德国的蛋糕。":[6709968,26208],"但是这个太贵了，一个是在差不多4-5欧左右。":[6736176,27216],"不行，这个太不行。":[6763392,13248],"这个是我家乡的一个特色，只有在这边有啊。":[6776640,22896],"能猜得出来这个是什么呢？我们一会看得到啊。":[6799536,28512],"1.99欧。":[6828048,11232],"德国人最爱的是他们面包上面的黄油，所以黄油不能缺。":[6839280,33552],"这一排全都是黄油。哦～还有猪油！":[6872832,23616],"有一个德国的fleischsalat，肉沙拉这个我从小爱吃。":[6896448,29520],"你们肯定没有吃过。":[6925968,12384],"这边有各种样的芝士，但这个我们就不买，太贵了。":[6938352,28656],"不然的话我们就超标了。":[6967008,15264],"我们在德国是一个爱吃酸奶的一个大国。":[6982272,23904],"一杯一杯的酸奶有各种各样的口味。":[7006176,22176],"德国是巧克力天堂，所以这边所有的巧克力又大又便宜。":[7028352,30960],"你们看，2欧这么大的strawberry cheesecake。":[7059312,24048],"OK呢，我们现在到家了。":[7083360,15984],"然后我们花了11点多一丢丢欧，换成人民币的话86人民币。":[7099344,35280],"那我看第一个才两欧，跟我的小手臂一样大。":[7134624,23760],"你拆开了之后，它里面长这样：饼干、巧克力、草莓酱。":[7158384,31536],"但这个会容易腻，我的牙齿都快掉了，它甜到这个程度。":[7189920,29808],"第二个是我从小特别喜欢的……Maxiking！":[7219728,22608],"它跟图片一模一样。":[7242336,13968],"这个要放到冰箱，因为外面那个巧克力和饼干碎，它是冻起来的。":[7256304,33552],"对我来说童年回忆，没有比这个更好吃的。":[7289856,22608],"第三个，翻译到中文我应该会叫它果冻dongdongduangduang的那种东西。":[7312464,38304],"但是没有水果的那个味道。":[7350768,15264],"香草酱流上去，然后就这样duangduangduang……":[7366032,23760],"它们俩是一个完美的配合。":[7389792,16992],"另外一个是这个：klobmasse，土豆棉签球。":[7406784,24624],"你拿里面的泥把它揉成一个球，这个球像汤圆一样放到白开水。":[7431408,33984],"然后一旦它从地板……从锅底piu～飘在上面的话，你知道它好了。":[7465392,35856],"现在轮到非常典型的一个德国的东西：apfel grieben schmalz。":[7501248,31968],"平时会怎么吃呢？拿这个猪油直接涂在面包上，然后就可以吃。":[7533216,37584],"但是呢我会吃得更好一点：我拿我们的血肠，然后直接放上去啊。":[7570800,34272],"你现在肯定在问为什么它叫血肠，因为它是猪的血做出来。":[7605072,31968],"那个油在你整个嘴巴里面，特别好吃。":[7637040,21888],"下一个是fleischsalat，我们试一下啊，这个直接放到面包上。":[7658928,32544],"德国有什么东西不能放在面包上吗？不，everything is放在面包上。":[7691472,37296],"啊，巨咸。":[7728768,11232],"Last but not least, the milchreis，牛奶做出来的米布丁。":[7740000,29376],"牛奶里面煮开的大米，然后它是一个甜品。":[7769376,23904],"世界上最好吃的东西就是这些，浓郁的樱桃的口味。":[7793280,28368],"OK，我们今天花了100人民币，在超市里面买了我觉得最奇葩的或者最典型的德国的东西。":[7821648,47664],"如果你们很喜欢的话记得评论。":[7869312,17424],"OK溜了，mua，拜拜！":[7886736,17712],"超市":[7904448,11232],"欧元":[7915680,11232],"典型":[7926912,11232],"家乡":[7938144,11232],"黄油":[7949376,11232],"芝士":[7960608,11232],"超标":[7971840,11232],"酸奶":[7983072,11232],"口味":[7994304,11232],"天堂":[8005536,11232],"便宜":[8016768,11232],"童年":[8028000,11232],"回忆":[8039232,11232],"配合":[8050464,11232],"血肠":[8061696,11232],"咸":[8072928,11232],"甜品":[8084160,11232],"奇葩":[8095392,11232],"一周":[8106624,11232],"受得了":[8117856,11232],"逛":[8129088,11232],"物价":[8140320,11232],"离谱":[8151552,11232],"老铁":[8162784,11232],"味道":[8174016,11232],"舒适":[8185248,11232],"带派":[8196480,11232],"轻易":[8207712,11232],"打麻将":[8218944,11232],"赢":[8230176,11232],"卡片机":[8241408,11232],"城市":[8252640,11232],"出片":[8263872,11232],"拍照":[8275104,11232],"荷兰人":[8286336,11232],"金额":[8297568,11232],"零食":[8308800,11232],"火锅":[8320032,11232],"开发":[8331264,8208],"能吃":[8339472,11232],"皮蛋":[8350704,11232],"豆腐":[8361936,11232],"成都":[8373168,11232],"腐乳":[8384400,11232],"菜市场":[8395632,11232],"第三次":[8406864,11232],"螺蛳粉":[8418096,11232],"辣":[8429328,11232],"模糊":[8440560,11232],"国外":[8451792,11232],"太……了":[8463024,11232],"包子":[8474256,11232],"一口气":[8485488,11232],"帅哥":[8496720,11232],"女巫":[8507952,11232],"毒药":[8519184,11232],"开车":[8530416,11232],"紧张":[8541648,11232],"上海":[8552880,11232],"意大利人":[8564112,11232],"回家":[8575344,11232],"想家":[8586576,11232],"缓解":[8597808,11232],"经痛":[8609040,11232],"千奇百怪":[8620272,11232],"那么":[8631504,7920],"方法":[8639424,11232],"一周只嗦粉，外国人受得了吗？":[8650656,18864],"用100人民币逛德国超市，物价便宜到离谱？":[8669520,26928],"老铁们，这大油边味道舒适挺带派，但是别轻易挑战呐！":[8696448,31968],"老外第一次打麻将！竟然还赢啦！":[8728416,21744],"卡片机挑战 你的城市出片吗？":[8750160,19584],"荷兰人《随机金额吃零食》挑战！":[8769744,18720],"老外对中国火锅的开发不足1%…这都能吃?!":[8788464,28224],"老外挑战皮蛋豆腐":[8816688,14400],"老外挑战成都腐乳":[8831088,14400],"外国人第三次挑战螺狮粉~辣到模糊？":[8845488,22896],"在国外太想吃包子了，一口气做50个":[8868384,24480],"俩外国帅哥挑战女巫的毒药":[8892864,19728],"挑战第一次在中国开车！":[8912592,15840],"上海把意大利人带回家了？！":[8928432,16560],"缓解经痛都那么千奇百怪吗？":[8944992,18144]},"file":"audio-x-d3840ee4.bin"},"audio":{"f":{"黑头发":"audio/f_e859644dcd.mp3","有点像":"audio/f_de343d5a3b.mp3","为啥染了黑头发显得更年轻了呢":"audio/f_b0ef488503.mp3","铁蛋还是黑头发显得你高级，有点像费翔":"audio/f_010ac70950.mp3"},"m":{"黑头发":"audio/m_e859644dcd.mp3","为啥染了黑头发显得更年轻了呢":"audio/m_b0ef488503.mp3","有点像":"audio/m_de343d5a3b.mp3","铁蛋还是黑头发显得你高级，有点像费翔":"audio/m_010ac70950.mp3"}},"padlet":"https://padlet.com/jiahangwuphd/anecdote-genre-posts-s0243s6kxpr9vb0k1o5a","submitUrl":"","classBest":null};
 WEEKLY=library.weekly;VIDEOS=library.videos;CHALLENGES=library.challenges;
 if(library.audio)EXTRA_AUD=library.audio;if(library.audioPack)EXTRA_PACK=library.audioPack;
 if(library.padlet)PADLET_URL=library.padlet;
 if(library.submitUrl!=null)CONFIG.submitUrl=library.submitUrl;if(library.classBest!==undefined)CONFIG.classBest=library.classBest;
 syncVideos();
}
if(TEACHER){unlock(0);unlock(1);unlock(2);unlock(3);document.getElementById('teacher-panel').style.display='block';}
document.getElementById('comment-input').addEventListener('input',function(){S.comment=this.value;save();});
window.addEventListener('resize',function(){if(document.getElementById('s-staging').classList.contains('on'))drawLines();});
applyGloss();setDmSpeed(dmSpeed);setSoundBtn();
renderHub();renderHome();updateFans();
addEnToggles(document);
var moPend=false,MO_G=null;
function moWork(){moPend=false;addEnToggles(document);enMarkSoon();splitEn(document.querySelector('.g'));scheduleWrap();try{MO_G.takeRecords();}catch(e){}}
MO_G=new MutationObserver(function(){if(moPend)return;moPend=true;requestAnimationFrame(moWork);});
MO_G.observe(document.querySelector('.g'),{childList:true,subtree:true});
setLookup(lookupOn);setShowEn(showEn);updateVoiceButtons();updateTabbar((document.querySelector('.screen.on')||{}).id);enMark(document.body);new MutationObserver(enMarkSoon).observe(document.body,{childList:true,subtree:true});maybeTour('s-home');
homeStartLabel();setTimeout(function(){var active=document.querySelector('.screen.on');if(active&&active.id==='s-home'&&document.getElementById('guide-bubble').hidden)guideScreen('s-home');},600);olWake();olGuideScarf();setTimeout(olPeek,800);
setInterval(function(){if(document.hidden||!FX_OK)return;var r=Math.random();var c=document.querySelector('.screen.on .hb-dog');if(c&&r<.5)ollieAct(c,r<.2?'nod':r<.35?'look':'tilt',1800);else if(r>.75)ollie(r>.9?'tilt':'nod');},7000);

if(/[?&]listen=1(?:&|$)/.test(location.search)){
  window.addEventListener('DOMContentLoaded',function(){
    goScript();
  },{once:true});
}
