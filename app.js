const groups = {
  "Numbers & Basics": `yi|一|one|第一|我有一个朋友。\ner|二|two|二月|我有两个苹果。\nsan|三|three|三个人|桌上有三本书。\nsi|四|four|四月|一年有四个季节。\nwu|五|five|五月|我们五点见。\nliu|六|six|六月|他六岁了。\nqi|七|seven|七天|一个星期有七天。\nba|八|eight|八点|现在八点。\nju|九|nine|九月|九月天气很好。\nshi|十|ten|十分钟|请等十分钟。\nbai|百|hundred|一百元|这本书一百元。\nqian|千|thousand|一千元|这里有一千个人。\nwan|万|ten thousand|一万块|这辆车一万块。\nling|零|zero|零度|今天是零度。\ndi|第|ordinal marker|第一名|她是第一名。`,
  "People & Pronouns": `wo|我|I / me|我们|我是学生。\nni|你|you|你好|你好吗？\nta|他 / 她 / 它|he / she / it|她很好|她是我的朋友。\nwomen|我们|we / us|我们家|我们一起去吧。\nnimen|你们|you all|你们好|你们都是学生。\ntamen|他们 / 她们 / 它们|they / them|他们家|他们在学校。\nren|人|person / people|中国人|这里人很多。\nnan|男|male / man|男老师|他是男人。\nnu|女|female / woman|女儿|她是女人。\nfu|父|father|父母|我的父亲很忙。\nmu|母|mother|父母|我的母亲在家。\ner|儿|son|儿子|他有一个儿子。\nnuer|女儿|daughter|小女儿|她有一个女儿。\nge|哥|older brother|哥哥|我哥哥会开车。\ndi|弟|younger brother|弟弟|弟弟在睡觉。\njie|姐|older sister|姐姐|姐姐是老师。\nmei|妹|younger sister|妹妹|妹妹很开心。\npengyou|朋友|friend|好朋友|他是我的好朋友。\nlaoshi|老师|teacher|中文老师|老师在教我们。\nxuesheng|学生|student|大学生|我是学生。\ntongxue|同学|classmate|老同学|她是我同学。\nrenmin|人民|people / public|人民公园|人民很高兴。`,
  "Home & Daily Life": `jia|家|home / family|回家|我现在回家。\nfang|房|room / house|房间|这是一间小房。\nmen|门|door|开门|请开门。\nchuang|窗|window|窗户|请关窗。\nzhuo|桌|table / desk|桌子上|书在桌子上。\nyi|椅|chair|椅子|请坐在椅子上。\nchuang|床|bed|上床|孩子在床上。\nshu|书|book|看书|我晚上看书。\nbi|笔|pen / pencil|一支笔|这是我的笔。\nzhi|纸|paper|白纸|桌上有纸。\ndiannao|电脑|computer|用电脑|我用电脑工作。\nshouji|手机|mobile phone|看手机|我的手机在这里。\ndianshi|电视|television|看电视|爸爸在看电视。\ndeng|灯|light / lamp|开灯|请开灯。\nshui|水|water|喝水|我想喝水。\nhuo|火|fire|开火|火很热。\ndian|电|electricity|没电|手机没电了。\nqi|气|gas / air|天气|今天天气很好。\nshucai|蔬菜|vegetable|买蔬菜|我去买蔬菜。\nrou|肉|meat|吃肉|他不吃肉。\nfan|饭|rice / meal|吃饭|我们去吃饭吧。\nmian|面|noodles|一碗面|我想吃面。\nshuiguo|水果|fruit|买水果|水果很新鲜。\nyinliao|饮料|drink / beverage|冷饮料|我要一杯饮料。\nyifu|衣服|clothes|新衣服|这件衣服很好看。\nxie|鞋|shoes|新鞋|我的鞋很干净。\nmao|帽|hat|一顶帽子|这顶帽子很漂亮。\nqian|钱|money|很多钱|我没有钱。\nqianbao|钱包|wallet|找钱包|我的钱包在哪儿？\nyaoshi|钥匙|key|一把钥匙|钥匙在桌上。\nche|车|vehicle / car|开车|他会开车。\ngongjiao|公交|bus|坐公交|我坐公交去学校。`,
  "Places & Directions": `shang|上|up / above|桌上|书在桌上。\nxia|下|down / below|楼下|他在楼下。\nzuo|左|left|左边|银行在左边。\nyou|右|right|右边|学校在右边。\nqian|前|front|前面|车在前面。\nhou|后|back / behind|后面|我在你后面。\nli|里|inside / in|家里|妈妈在家里。\nwai|外|outside / out|门外|他在门外。\nzhong|中|middle / center|中国|我在中国。\ndong|东|east|东边|太阳从东边来。\nxi|西|west|西边|学校在西边。\nnan|南|south|南方|南方很热。\nbei|北|north|北方|北京在北方。\nshangmian|上面|above / on top|桌子上面|手机在桌子上面。\nxiamian|下面|below / under|桌子下面|猫在桌子下面。\nlimian|里面|inside|房间里面|他在房间里面。\nwaimian|外面|outside|在外面|外面很冷。\njiaxiang|家乡|hometown|我的家乡|我很想家乡。\nchengshi|城市|city|大城市|这是一个大城市。\nxuexiao|学校|school|去学校|我每天去学校。\ngongsi|公司|company / office|在公司|爸爸在公司工作。\nyiyuan|医院|hospital|去医院|她去医院了。\nshangdian|商店|shop / store|小商店|商店在前面。\nyinhang|银行|bank|去银行|银行今天开门。\ngongyuan|公园|park|去公园|我们去公园吧。\nhuochezhan|火车站|train station|到火车站|火车站在这里。\njichang|机场|airport|去机场|明天我去机场。\nguojia|国家|country|我的国家|中国是一个国家。\nshijie|世界|world|全世界|世界很大。\ndifang|地方|place|这个地方|这个地方很好。`,
  "Time & Date": `tian|天|day / sky|今天|今天天气很好。\njintian|今天|today|今天下午|今天我很忙。\nmingtian|明天|tomorrow|明天见|明天我们去学校。\nzuotian|昨天|yesterday|昨天晚上|昨天我很累。\nzao|早|morning / early|早上好|你今天起得早。\nshangwu|上午|morning / AM|今天上午|我上午有课。\nxiawu|下午|afternoon / PM|下午三点|下午我去公园。\nwanshang|晚上|night / evening|晚上好|晚上我看书。\nxingqi|星期|week / day of week|星期一|今天星期一。\nyue|月|month / moon|下个月|下个月见。\nnian|年|year|今年|今年很好。\nxianzai|现在|now|现在开始|我现在在家。\nyihou|以后|later / after|以后再说|我以后会来。\nyiqian|以前|before / ago|以前的事|我以前在这里。\nchangchang|常常|often|常常来|他常常看书。\nyoushi|有时|sometimes|有时候|我有时很忙。\nmeitian|每天|every day|每天早上|我每天学习。\nmei zhou|每周|every week|每周末|我每周去公园。\nmei yue|每月|every month|每月一次|我每月回家。\nmei nian|每年|every year|每年夏天|我每年旅行。`,
  "Common Verbs": `qu|去|go|去学校|我去学校。\nlai|来|come|回来|请来我家。\nzou|走|walk|走路|我们走路回家。\npao|跑|run|跑步|他每天跑步。\nshuo|说|speak / say|说中文|她会说中文。\nting|听|listen / hear|听音乐|我在听音乐。\nkan|看|look / see / read|看书|我喜欢看书。\nxie|写|write|写字|请写你的名字。\ndu|读|read aloud|读书|他在读书。\nbei|背|memorize / recite|背单词|我在背单词。\nwen|问|ask|问老师|请问老师。\nda|答|answer / reply|回答问题|请回答问题。\nchi|吃|eat|吃饭|你吃饭了吗？\nhe|喝|drink|喝茶|我想喝茶。\nshui|睡|sleep|睡觉|孩子在睡觉。\nqi|起|get up / rise|起床|我七点起床。\nzuo|坐|sit / do / make|坐下|请坐下。\nzhan|站|stand|站起来|请站起来。\nmai|买|buy|买东西|我去买东西。\nmai|卖|sell|卖水果|他卖水果。\ngei|给|give|给你|这个给你。\nna|拿|take / hold|拿书|请拿这本书。\nfang|放|put / place|放这里|请放在这里。\nkai|开|open / turn on|开门|请开门。\nguan|关|close / turn off|关灯|请关灯。\nxue|学|learn / study|学中文|我学中文。\njiao|教|teach|教学生|她教学生中文。\ngongzuo|工作|work|去工作|爸爸去工作。\nxiuxi|休息|rest|休息一下|请休息一下。\nhui|回|return / go back|回家|我想回家。`,
  "Adjectives & Descriptions": `da|大|big / large|大房子|这个房子很大。\nxiao|小|small / little|小孩子|这个孩子很小。\ngao|高|tall / high|很高|这座山很高。\nai|矮|short (height)|不高|他不高，很矮。\nchang|长|long|很长|这条路很长。\nduan|短|short (length/time)|很短|这支笔很短。\nhao|好|good / well|很好|今天天气很好。\nhuai|坏|bad / broken|坏了|我的电脑坏了。\nduo|多|many / much|很多|这里人很多。\nshao|少|few / little|很少|今天人很少。\nxin|新|new|新书|这是一本新书。\nju|旧|old|旧车|这辆车很旧。\nre|热|hot|很热|今天很热。\nleng|冷|cold|很冷|外面很冷。\nkuai|快|fast / quick|很快|他跑得很快。\nman|慢|slow|慢一点|请说慢一点。\nyuan|远|far|很远|学校离家很远。\njin|近|near / close|很近|商店很近。\nganjing|干净|clean|很干净|房间很干净。\nzang|脏|dirty|很脏|这件衣服很脏。\npiao liang|漂亮|pretty / beautiful|很漂亮|这朵花很漂亮。\nnan kan|难看|ugly|不好看|这个帽子很难看。\nrong yi|容易|easy|很容易|这个问题很容易。\nnan|难|difficult / hard|太难了|中文不太难。\nkai xin|开心|happy / glad|很开心|今天我很开心。\nnan guo|难过|sad / upset|很难过|她很难过。\nlei|累|tired|很累|我今天很累。\nmang|忙|busy|很忙|老师很忙。\nxian|闲|free / not busy|不忙|我今天不忙。\nyou yong|有用|useful|很有用|这本书很有用。`,
  "Important Words & Particles": `shi|是|is / am / are|我是|我是学生。\nyou|有|have / there is|有时间|我今天有时间。\nde|的|possessive / descriptive marker|我的书|这是我的书。\nle|了|completed action / change marker|来了|他来了。\nju|就|then / right away|就来|我马上就来。\nye|也|also / too|我也要|我也喜欢中文。\nhai|还|still / also|还好|我还在这里。\ndou|都|all / both|都很好|我们都很好。\nshenme|什么|what|什么人|你想吃什么？\nshei|谁|who|是谁|他是谁？\nna li|哪里|where|在哪里|你住在哪里？\nweishenme|为什么|why|为什么呢|你为什么忙？\nzenme|怎么|how|怎么去|学校怎么去？\nji|几|how many / several|几个|你有几本书？\nkeyi|可以|can / may / allowed|可以吗|我可以进来吗？\nyao|要|want / need / will|我要|我要喝水。\nneng|能|can / able to|能来吗|你明天能来吗？\nhui|会|can / know how to / will|会说|我会说一点中文。\nbu|不|not / no|不是|我不是老师。\nhao de|好的|okay / all right|好的，谢谢|好的，我们走吧。`
};

Object.assign(groups, {
  "Phrases & Expressions": `nǐ hǎo|你好|hello|你好|你好。\nwǒ shì|我是|I am|我是|我是学生。\nxièxie|谢谢|thank you|谢谢|谢谢你。\nbù kèqi|不客气|you are welcome|不客气|不客气。\nduìbuqǐ|对不起|sorry|对不起|对不起，我来晚了。\npéngyou hǎo|朋友好|hello friend|朋友好|朋友好！\nlǎoshī hǎo|老师好|hello teacher|老师好|老师好！\nzài jiàn|再见|goodbye|再见|明天见。\nmíngtiān jiàn|明天见|see you tomorrow|明天见|我们明天见。\nhǎo ma|好吗|how are you?|好吗|你好吗？\nzài jiā|在家|at home|在家|我今天在家。\nhuí jiā|回家|go home|回家|我现在回家。\nchū mén|出门|go out / leave home|出门|他早上出门。\nguān mén|关门|close the door|关门|请关门。\nkāi mén|开门|open the door|开门|请开门。\nshuì jiào|睡觉|go to sleep|睡觉|孩子在睡觉。\nchī fàn|吃饭|eat a meal|吃饭|我们去吃饭吧。\nhē shuǐ|喝水|drink water|喝水|我想喝水。\nzuò fàn|做饭|cook food|做饭|妈妈在做饭。\nxǐ shǒu|洗手|wash hands|洗手|请先洗手。\njīntiān tiānqì hǎo|今天天气好|the weather is good today|今天天气好|今天天气很好。\nxiàwǔ hǎo|下午好|good afternoon|下午好|老师，下午好。\nwǎnshang hǎo|晚上好|good evening|晚上好|晚上好，朋友。\nxiànzài qù|现在去|go now|现在去|我们现在去。\nyǐqián qù|以前去|went before|以前去|我以前去过。\nyǐhòu qù|以后去|will go later|以后去|我以后去。\nměitiān|每天|every day|每天|我每天学习。\nchángcháng lái|常常来|often come|常常来|请常常来。\nyǒushí qù|有时去|sometimes go|有时去|我有时去公园。\nhěn jiǔ|很久|very long time|很久|我们很久没见。\nqù xuéxiào|去学校|go to school|去学校|我每天去学校。\nqù gōngsī|去公司|go to work / company|去公司|爸爸去公司。\nzài yòubiān|在右边|on the right|在右边|银行在右边。\nzài zuǒbiān|在左边|on the left|在左边|学校在左边。\nzài qiánmiàn|在前面|in front|在前面|车在前面。\nzài hòumiàn|在后面|behind|在后面|我在你后面。\njìn lái|进来|come in|进来|请进来。\nchū qù|出去|go out|出去|我们出去吧。\nlí wǒ hěn jìn|离我很近|very close to me|离我很近|学校离我很近。\nhěn yuǎn|很远|very far|很远|火车站很远。\nkàn shū|看书|read a book|看书|我晚上看书。\nxiě zì|写字|write characters|写字|请写字。\ntīng shuō|听说|listen and speak|听说|我听说他来了。\nwèn wèntí|问问题|ask a question|问问题|请问问题。\ndá'àn|答案|answer|答案|答案在书里。\nbèi shū|背书|memorize text|背书|他在背书。\nxuéxí|学习|study / learn|学习|我每天学习中文。\ngōngzuò|工作|work|工作|他在公司工作。\nxiūxi|休息|rest|休息|请休息一下。\nmǎi dōngxi|买东西|buy things|买东西|我去买东西。\nhěn hǎo|很好|very good|很好|今天很好。\nbù hǎo|不好|not good|不好|这个不好。\nhěn dà|很大|very big|很大|这个房子很大。\nhěn xiǎo|很小|very small|很小|这个孩子很小。\nhěn duō|很多|a lot / many|很多|这里人很多。\nhěn shǎo|很少|very few|很少|今天人很少。\nhěn kuài|很快|very fast|很快|他跑得很快。\nhěn màn|很慢|very slow|很慢|请说慢一点。\nhěn rè|很热|very hot|很热|今天很热。\nhěn lěng|很冷|very cold|很冷|外面很冷。\ngānjìng|干净|clean|干净|房间很干净。\nhěn piàoliang|很漂亮|very beautiful|很漂亮|这朵花很漂亮。\nhěn róngyì|很容易|very easy|很容易|这个问题很容易。\nhěn nán|很难|very hard / difficult|很难|这个问题很难。\nhěn lèi|很累|very tired|很累|我今天很累。\nhěn máng|很忙|very busy|很忙|老师很忙。\nhěn kāixīn|很开心|very happy|很开心|今天我很开心。\nhěn nánguò|很难过|very sad|很难过|她很难过。\nyǒuyòng|有用|useful|有用|这本书很有用。\nméiyòng|没用|useless|没用|这个没用。\nyī qù jiù huí|一去就回|go and come right back|一去就回|我一去就回。\nyī kàn jiù dǒng|一看就懂|understand as soon as you see it|一看就懂|你一看就懂。\nyī chī jiù bǎo|一吃就饱|get full as soon as you eat|一吃就饱|我一吃就饱。\nyī shuì jiù hǎo|一睡就好|get better as soon as you sleep|一睡就好|你一睡就好。\nyī dào jiù zuò|一到就做|do it right away when you arrive|一到就做|我一到就做。`
});
Object.assign(groups, {
  "Work & Office": `qù gōngzuò|去工作|go to work|去工作|我每天去工作。\nzài gōngsī|在公司|at the office / company|在公司|我现在在公司。\nkāi diànnǎo|开电脑|turn on the computer|开电脑|请开电脑。\nguān diànnǎo|关电脑|turn off the computer|关电脑|请关电脑。\nxiě bàogào|写报告|write a report|写报告|我在写报告。\nkàn wénjiàn|看文件|read documents|看文件|请看这个文件。\nfā yóujiàn|发邮件|send email|发邮件|我给老板发邮件。\nhuífù|回复|reply / respond|回复邮件|请回复我的邮件。\ndǎ diànhuà|打电话|make a call|打电话|我给朋友打电话。\njiē diànhuà|接电话|answer the phone|接电话|请接电话。\nkāi huì|开会|have a meeting|开会|我们下午开会。\nzuò bǐjì|做笔记|take notes|做笔记|请做笔记。\nwèn wèntí|问问题|ask questions|问问题|请问问题。\nbāngmáng|帮忙|help / assist|帮忙|请帮我一个忙。\nwánchéng|完成|finish / complete|完成工作|我完成工作了。\nshàngbān|上班|start work / on duty|上班|我八点上班。\nxiàbān|下班|finish work / off duty|下班|我五点下班。\nzǎo dào|早到|arrive early|早到|请早到。\nwǎn dào|晚到|arrive late|晚到|他今天晚到。\nànshí|按时|on time|按时到|请按时到。\nměitiān gōngzuò|每天工作|work every day|每天工作|我每天工作。\nhěn máng|很忙|very busy|很忙|今天我很忙。\nhěn lèi|很累|very tired|很累|下班后我很累。\nxiūxi yíxià|休息一下|take a short break|休息一下|请休息一下。\nxiànzài zuò|现在做|do it now|现在做|我现在做。\ntóngshì hǎo|同事好|hello colleague|同事好|同事好！\njīnglǐ|经理|manager|公司经理|经理在开会。\nlǎobǎn|老板|boss|我的老板|老板很忙。\ndàjiā|大家|everyone / all colleagues|大家好|大家一起工作。\nyìqǐ gōngzuò|一起工作|work together|一起工作|我们一起工作。\nhěn hǎo hézuò|很好合作|easy to work with|很好合作|我们很好合作。\nyǒu wèntí jiù wèn|有问题就问|ask if you have questions|有问题就问|有问题就问老师。\nxièxie nǐ de bāngzhù|谢谢你的帮助|thank you for your help|谢谢你的帮助|谢谢你的帮助。\nbù kèqi|不客气|you are welcome|不客气|不客气。\nduìbuqǐ|对不起|sorry / my mistake|对不起|对不起，我来晚了。\nzuò de hǎo|做得好|well done / good job|做得好|你做得好！\nhěn hǎo|很好|very good|很好|这个很好。\nhěn kuài|很快|very fast|很快|他做得很快。\nhěn qīngchu|很清楚|very clear|很清楚|我明白得很清楚。\njiǎndān róngyì|简单容易|simple and easy|简单容易|这个很简单容易。\nyǒuxiào|有效|effective / useful|很有效|这个方法很有效。\nméi wèntí|没问题|no problem|没问题|没问题，我来做。\nhǎode|好的|okay / will do|好的|好的，我知道了。\nmíngbai|明白|understand / got it|明白|我明白了。\nzhīdào le|知道了|I know / I see|知道了|我知道了。\nyī dào jiù gōngzuò|一到就工作|start working right when you arrive|一到就工作|我一到就工作。\nyī shōu dào jiù huífù|一收到就回复|reply as soon as you get it|一收到就回复|我一收到就回复。\nyī kāi huì jiù zuò bǐjì|一开会就做笔记|take notes as soon as the meeting starts|一开会就做笔记|我一开会就做笔记。\nyī zuò wán jiù xiàbān|一做完就下班|leave work right after finishing|一做完就下班|我一做完就下班。\nyǒu shì jiù shuō|有事就说|speak up if you have something|有事就说|有事就说。`
});
Object.assign(groups, {
  "Feelings": `wǒ hěn kāixīn|我很开心|I am very happy|我很开心|我很开心。\nwǒ hěn gāoxìng|我很高兴|I am very glad|我很高兴|我很高兴。\nwǒ hěn kuàilè|我很快乐|I am very joyful|我很快乐|我很快乐。\nwǒ hěn xìngfú|我很幸福|I feel very blessed|我很幸福|我很幸福。\nwǒ hěn mǎnyì|我很满意|I am very satisfied|我很满意|我很满意。\nwǒ hěn zìháo|我很自豪|I feel very proud|我很自豪|我很自豪。\nwǒ hěn ānxīn|我很安心|I feel very at peace|我很安心|我很安心。\nwǒ hěn fàngxīn|我很放心|I feel very relieved|我很放心|我很放心。\nwǒ hěn shūchàng|我很舒畅|I feel very relaxed|我很舒畅|我很舒畅。\nwǒ hěn rèqíng|我很热情|I feel very enthusiastic|我很热情|我很热情。\nwǒ hěn xǐhuan|我很喜欢|I like it very much|我很喜欢|我很喜欢。\nwǒ hěn ài|我很爱|I love very much|我很爱|我很爱。\nwǒ hěn gǎnjī|我很感激|I am very grateful|我很感激|我很感激。\nwǒ hěn zhēnxī|我很珍惜|I cherish it very much|我很珍惜|我很珍惜。\nwǒ hěn yǒuqù|我很有趣|I find it very fun|我很有趣|我很有趣。\nwǒ hěn nánguò|我很难过|I am very sad|我很难过|我很难过。\nwǒ hěn shāngxīn|我很伤心|I am very heartbroken|我很伤心|我很伤心。\nwǒ hěn shīwàng|我很失望|I am very disappointed|我很失望|我很失望。\nwǒ hěn shēngqì|我很生气|I am very angry|我很生气|我很生气。\nwǒ hěn fánnǎo|我很烦恼|I am very worried|我很烦恼|我很烦恼。\nwǒ hěn dānxīn|我很担心|I am very anxious|我很担心|我很担心。\nwǒ hěn hàipà|我很害怕|I am very scared|我很害怕|我很害怕。\nwǒ hěn hàixiū|我很害羞|I am very shy|我很害羞|我很害羞。\nwǒ hěn kùnhuò|我很困惑|I am very confused|我很困惑|我很困惑。\nwǒ hěn wúliáo|我很无聊|I am very bored|我很无聊|我很无聊。\nwǒ hěn lèi|我很累|I am very tired|我很累|我很累。\nwǒ yālì dà|我压力大|I feel very stressed|我压力大|我压力大。\nwǒ hěn jǐnzhāng|我很紧张|I am very nervous|我很紧张|我很紧张。\nwǒ bù shūfu|我不舒服|I feel very unwell|我不舒服|我不舒服。\nwǒ hěn lěngmò|我很冷漠|I feel very indifferent|我很冷漠|我很冷漠。\nwǒ hěn xiǎngniàn nǐ|我很想念你|I miss you very much|我很想念你|我很想念你。\nwǒ hěn guàniàn nǐ|我很挂念你|I am very concerned about you|我很挂念你|我很挂念你。\nwǒ hěn gǎndòng|我很感动|I am very touched|我很感动|我很感动。\nwǒ hěn hàoqí|我很好奇|I am very curious|我很好奇|我很好奇。\nwǒ hěn jīngyà|我很惊讶|I am very surprised|我很惊讶|我很惊讶。\nwǒ hěn qīngsōng|我很轻松|I feel very relaxed|我很轻松|我很轻松。\nwǒ hěn shūfu|我很舒服|I feel very comfortable|我很舒服|我很舒服。\nwǒ hěn jīdòng|我很激动|I am very excited|我很激动|我很激动。\nwǒ hěn zìxìn|我很自信|I am very confident|我很自信|我很自信。\nwǒ hěn yǒnggǎn|我很勇敢|I am very brave|我很勇敢|我很勇敢。\nwǒ yí jiàn dào nǐ jiù kāixīn|我一见到你就开心|I am happy as soon as I see you|我一见到你就开心|我一见到你就开心。\nwǒ yì tīng dào jiù gǎndòng|我一听到就感动|I am moved as soon as I hear it|我一听到就感动|我一听到就感动。\nwǒ yì xiǎng dào jiù xiào|我一想到就笑|I smile as soon as I think of it|我一想到就笑|我一想到就笑。\nwǒ yí yù dào jiù dānxīn|我一遇到就担心|I worry as soon as it happens|我一遇到就担心|我一遇到就担心。\nwǒ yì zuò wán jiù qīngsōng|我一做完就轻松|I feel relaxed as soon as I finish|我一做完就轻松|我一做完就轻松。\ntā yì shuō jiù shēngqì|他一说就生气|He gets angry as soon as he speaks|他一说就生气|他一说就生气。\ntā yì kàn jiù shīwàng|她一看就失望|She is disappointed as soon as she sees it|她一看就失望|她一看就失望。\nwǒ yì huí jiā jiù ānxīn|我一回家就安心|I feel at peace as soon as I get home|我一回家就安心|我一回家就安心。\nwǒ yì hé nǐ zài yìqǐ jiù xìngfú|我一和你在一起就幸福|I feel happy as soon as I am with you|我一和你在一起就幸福|我一和你在一起就幸福。\nwǒ yì xuéxí jiù jǐnzhāng|我一学习就紧张|I get nervous as soon as I study|我一学习就紧张|我一学习就紧张。`
});
Object.assign(groups, {
  "Body Parts & Health": `wǒ de tóu hěn téng|我的头很疼|My head hurts|我的头很疼|我的头很疼。\nwǒ de yǎnjing hěn lèi|我的眼睛很累|My eyes are very tired|我的眼睛很累|我的眼睛很累。\nwǒ de ěrduo tīng bù qīng|我的耳朵听不清|I can't hear clearly with my ears|我的耳朵听不清|我的耳朵听不清。\nwǒ de bízi bù tōng|我的鼻子不通|My nose is blocked|我的鼻子不通|我的鼻子不通。\nwǒ de zuǐ hěn gān|我的嘴很干|My mouth is very dry|我的嘴很干|我的嘴很干。\nwǒ de yá hěn téng|我的牙很疼|My tooth hurts|我的牙很疼|我的牙很疼。\nwǒ de bózi hěn suān|我的脖子很酸|My neck is stiff / sore|我的脖子很酸|我的脖子很酸。\nwǒ de jiān hěn téng|我的肩很疼|My shoulder hurts|我的肩很疼|我的肩很疼。\nwǒ de shǒu hěn suān|我的手很酸|My hands feel sore / tired|我的手很酸|我的手很酸。\nwǒ de shǒuzhǐ hěn xiǎo|我的手指很小|My fingers are small|我的手指很小|我的手指很小。\nwǒ de shēntǐ hěn hǎo|我的身体很好|My body is very healthy|我的身体很好|我的身体很好。\nwǒ de dùzi è le|我的肚子饿了|My stomach is hungry|我的肚子饿了|我的肚子饿了。\nwǒ de dùzi téng|我的肚子疼|My stomach hurts|我的肚子疼|我的肚子疼。\nwǒ de tuǐ hěn lèi|我的腿很累|My legs are very tired|我的腿很累|我的腿很累。\nwǒ de jiǎo hěn tòng|我的脚很痛|My feet hurt|我的脚很痛|我的脚很痛。\nwǒ tóuyūn|我头晕|I feel dizzy|我头晕|我头晕。\nwǒ xīntiào hěn kuài|我心跳很快|My heart beats very fast|我心跳很快|我心跳很快。\nwǒ fāshāo|我发烧|I have a fever|我发烧|我发烧。\nwǒ liú hàn|我流汗|I am sweating|我流汗|我流汗。\nwǒ bù shūfu|我不舒服|I don't feel well|我不舒服|我不舒服。\ntā yǎnjing hěn dà|她眼睛很大|Her eyes are very big|她眼睛很大|她眼睛很大。\ntā bízi hěn gāo|他鼻子很高|His nose is very tall|他鼻子很高|他鼻子很高。\ntā shǒu hěn cháng|她手很长|Her hands are very long|她手很长|她手很长。\ntā tuǐ hěn cháng|她腿很长|Her legs are very long|她腿很长|她腿很长。\nwǒ yòng shǒu xiězì|我用手写字|I use my hands to write|我用手写字|我用手写字。\nwǒ yòng jiǎo zǒulù|我用脚走路|I use my feet to walk|我用脚走路|我用脚走路。\nwǒ yòng yǎnjing kàn shū|我用眼睛看书|I use my eyes to read|我用眼睛看书|我用眼睛看书。\nwǒ yòng ěrduo tīng huà|我用耳朵听话|I use my ears to listen|我用耳朵听话|我用耳朵听话。\nwǒ yòng zuǐ shuōhuà|我用嘴说话|I use my mouth to speak|我用嘴说话|我用嘴说话。\nwǒ yòng nǎozi xiǎng|我用脑子想|I use my brain to think|我用脑子想|我用脑子想。\nwǒ yì kàn jiù yǎnjing lèi|我一看就眼睛累|My eyes get tired as soon as I look / read|我一看就眼睛累|我一看就眼睛累。\nwǒ yì pǎo jiù tuǐ téng|我一跑就腿疼|My legs hurt as soon as I run|我一跑就腿疼|我一跑就腿疼。\nwǒ yì è jiù dùzi téng|我一饿就肚子疼|My stomach hurts as soon as I get hungry|我一饿就肚子疼|我一饿就肚子疼。\nwǒ yì jǐnzhāng jiù xīntiào kuài|我一紧张就心跳快|My heart beats fast as soon as I get nervous|我一紧张就心跳快|我一紧张就心跳快。\ntā yì kū jiù liúlèi|她一哭就流泪|She sheds tears as soon as she cries|她一哭就流泪|她一哭就流泪。\nwǒ yì gǎnmào jiù tóu téng|我一感冒就头疼|My head hurts as soon as I catch a cold|我一感冒就头疼|我一感冒就头疼。\nwǒ yì zuò jiù bózi suān|我一坐就脖子酸|My neck gets sore as soon as I sit|我一坐就脖子酸|我一坐就脖子酸。\nwǒ yì huà jiù shǒu suān|我一画就手酸|My hands get sore as soon as I draw|我一画就手酸|我一画就手酸。\nwǒ yí rè jiù liú hàn|我一热就流汗|I sweat as soon as it's hot|我一热就流汗|我一热就流汗。\nwǒ yì shuìjiào jiù shēntǐ shūfu|我一睡觉就身体舒服|My body feels better as soon as I sleep|我一睡觉就身体舒服|我一睡觉就身体舒服。\nnǐ shēntǐ hǎo ma|你身体好吗|How is your health?|你身体好吗|你身体好吗？\nwǒ yào duō hē shuǐ|我要多喝水|I need to drink more water|我要多喝水|我要多喝水。\nwǒ yào duō xiūxi|我要多休息|I need to rest more|我要多休息|我要多休息。\nqǐng yòng shǒu ná|请用手拿|Please use your hands to take it|请用手拿|请用手拿。\nxiǎoxīn bié shāng dào jiǎo|小心别伤到脚|Be careful not to hurt your foot|小心别伤到脚|小心别伤到脚。\ntā de xīn hěn wēnróu|她的心很温柔|Her heart is very gentle|她的心很温柔|她的心很温柔。\nwǒ de nǎozi hěn luàn|我的脑子很乱|My mind is very confused|我的脑子很乱|我的脑子很乱。\nwǒ xiǎng yào jiànkāng|我想要健康|I want to be healthy|我想要健康|我想要健康。\nduō yùndòng shēntǐ hǎo|多运动身体好|Exercise more for a healthy body|多运动身体好|多运动身体好。\nwǒ hěn hǎo, xièxie|我很好，谢谢|I am very well, thank you|我很好，谢谢|我很好，谢谢。`
});
const vocabulary = Object.entries(groups).flatMap(([group, rows]) => rows.split("\n").map(row => { const [pinyin, hanzi, meaning, phrase, sentence] = row.split("|"); return {group, pinyin, hanzi, meaning, phrase, sentence}; }));
// Tone marks make pronunciation practice possible without exposing the answer side.
const tones = {
  "一":"yī","二":"èr","三":"sān","四":"sì","五":"wǔ","六":"liù","七":"qī","八":"bā","九":"jiǔ","十":"shí","百":"bǎi","千":"qiān","万":"wàn","零":"líng","第":"dì",
  "我":"wǒ","你":"nǐ","他 / 她 / 它":"tā","我们":"wǒmen","你们":"nǐmen","他们 / 她们 / 它们":"tāmen","人":"rén","男":"nán","女":"nǚ","父":"fù","母":"mǔ","儿":"ér","女儿":"nǚ'ér","哥":"gē","弟":"dì","姐":"jiě","妹":"mèi","朋友":"péngyou","老师":"lǎoshī","学生":"xuésheng","同学":"tóngxué","人民":"rénmín",
  "家":"jiā","房":"fáng","门":"mén","窗":"chuāng","桌":"zhuō","椅":"yǐ","床":"chuáng","书":"shū","笔":"bǐ","纸":"zhǐ","电脑":"diànnǎo","手机":"shǒujī","电视":"diànshì","灯":"dēng","水":"shuǐ","火":"huǒ","电":"diàn","气":"qì","蔬菜":"shūcài","肉":"ròu","饭":"fàn","面":"miàn","水果":"shuǐguǒ","饮料":"yǐnliào","衣服":"yīfu","鞋":"xié","帽":"mào","钱":"qián","钱包":"qiánbāo","钥匙":"yàoshi","车":"chē","公交":"gōngjiāo",
  "上":"shàng","下":"xià","左":"zuǒ","右":"yòu","前":"qián","后":"hòu","里":"lǐ","外":"wài","中":"zhōng","东":"dōng","西":"xī","南":"nán","北":"běi","上面":"shàngmiàn","下面":"xiàmian","里面":"lǐmiàn","外面":"wàimiàn","家乡":"jiāxiāng","城市":"chéngshì","学校":"xuéxiào","公司":"gōngsī","医院":"yīyuàn","商店":"shāngdiàn","银行":"yínháng","公园":"gōngyuán","火车站":"huǒchēzhàn","机场":"jīchǎng","国家":"guójiā","世界":"shìjiè","地方":"dìfang",
  "天":"tiān","今天":"jīntiān","明天":"míngtiān","昨天":"zuótiān","早":"zǎo","上午":"shàngwǔ","下午":"xiàwǔ","晚上":"wǎnshang","星期":"xīngqī","月":"yuè","年":"nián","现在":"xiànzài","以后":"yǐhòu","以前":"yǐqián","常常":"chángcháng","有时":"yǒushí","每天":"měitiān","每周":"měizhōu","每月":"měiyuè","每年":"měinián",
  "去":"qù","来":"lái","走":"zǒu","跑":"pǎo","说":"shuō","听":"tīng","看":"kàn","写":"xiě","读":"dú","背":"bèi","问":"wèn","答":"dá","吃":"chī","喝":"hē","睡":"shuì","起":"qǐ","坐":"zuò","站":"zhàn","买":"mǎi","卖":"mài","给":"gěi","拿":"ná","放":"fàng","开":"kāi","关":"guān","学":"xué","教":"jiāo","工作":"gōngzuò","休息":"xiūxi","回":"huí",
  "大":"dà","小":"xiǎo","高":"gāo","矮":"ǎi","长":"cháng","短":"duǎn","好":"hǎo","坏":"huài","多":"duō","少":"shǎo","新":"xīn","旧":"jiù","热":"rè","冷":"lěng","快":"kuài","慢":"màn","远":"yuǎn","近":"jìn","干净":"gānjìng","脏":"zāng","漂亮":"piàoliang","难看":"nánkàn","容易":"róngyì","难":"nán","开心":"kāixīn","难过":"nánguò","累":"lèi","忙":"máng","闲":"xián","有用":"yǒuyòng",
  "是":"shì","有":"yǒu","的":"de","了":"le","就":"jiù","也":"yě","还":"hái","都":"dōu","什么":"shénme","谁":"shéi","哪里":"nǎlǐ","为什么":"wèishénme","怎么":"zěnme","几":"jǐ","可以":"kěyǐ","要":"yào","能":"néng","会":"huì","不":"bù","好的":"hǎode"
};
vocabulary.forEach(word => { word.pinyin = tones[word.hanzi] || word.pinyin; });
const extraSounds = { "个":"ge","两":"liǎng","本":"běn","元":"yuán","点":"diǎn","分":"fēn","钟":"zhōng","块":"kuài","很":"hěn","爱":"ài","妈":"mā","爸":"bà","做":"zuò","头":"tóu","疼":"téng","眼":"yǎn","睛":"jīng","耳":"ěr","朵":"duo","鼻":"bí","嘴":"zuǐ","牙":"yá","肩":"jiān","手":"shǒu","腿":"tuǐ","脚":"jiǎo","爱":"ài","亲":"qīn","间":"jiān","户":"hu","子":"zi","支":"zhī","白":"bái","这":"zhè","请":"qǐng","在":"zài","没":"méi","想":"xiǎng","杯":"bēi","件":"jiàn","顶":"dǐng","把":"bǎ","哪":"nǎ","哪儿":"nǎr","会":"huì","从":"cóng","太":"tài","座":"zuò","离":"lí","得":"de","吗":"ma","进":"jìn","谢":"xiè","再":"zài","见":"jiàn","一":"yī","了":"le","吧":"ba","呢":"ne","里":"lǐ","儿":"ér" };
const soundParts = Object.entries({...tones, ...extraSounds}).sort(([a], [b]) => b.length - a.length);
function toPinyin(text) {
  if (window.pinyinPro?.pinyin) {
    return window.pinyinPro.pinyin(text, { toneType: "symbol", nonZh: "removed" }).replace(/\s+/g, " ").trim();
  }
  let result = text;
  soundParts.forEach(([hanzi, pinyin]) => { result = result.split(hanzi).join(` ${pinyin} `); });
  return result.replace(/[。！？，、]/g, "").replace(/\s+/g, " ").trim();
}
function displayPinyin(word, text) {
  return text.replace(/[。！？，、]/g, "") === word.hanzi ? word.pinyin : toPinyin(text);
}
const cleanChinese = text => text.replace(/[。！？，、]/g, "");
const translationCache = new Map();
async function translateToEnglish(text) {
  if (translationCache.has(text)) return translationCache.get(text);
  const saved = localStorage.getItem(`mandarin-translation:${text}`);
  if (saved) { translationCache.set(text, saved); return saved; }
  const request = fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=zh-CN&tl=en&dt=t&q=${encodeURIComponent(text)}`)
    .then(response => { if (!response.ok) throw new Error("Translation unavailable"); return response.json(); })
    .then(data => data[0].map(part => part[0]).join(""))
    .then(translation => { translationCache.set(text, translation); localStorage.setItem(`mandarin-translation:${text}`, translation); return translation; });
  translationCache.set(text, request);
  try { const translation = await request; translationCache.set(text, translation); return translation; }
  catch { translationCache.delete(text); return "English translation unavailable. Please check your connection."; }
}
function preferredMandarinVoice() {
  const chineseVoices = speechSynthesis.getVoices().filter(voice => /^zh(-|_)/i.test(voice.lang));
  const naturalVoice = chineseVoices.find(voice => /xiaoxiao|huihui|xiaoyi|female|woman|女|natural/i.test(voice.name));
  return naturalVoice || chineseVoices.find(voice => voice.localService) || chineseVoices[0];
}
speechSynthesis.onvoiceschanged = preferredMandarinVoice;
let selected = "All words";
let progressFilter = "all";
let query = "";
const deck = document.querySelector("#deck");
const count = document.querySelector("#count");
const template = document.querySelector("#card-template");
const filters = document.querySelector("#filters");
const progressFilters = document.querySelector("#progress-filters");
const learnedCards = new Set(JSON.parse(localStorage.getItem("mandarin-learned-cards") || "[]"));
const cardKey = word => `${word.group}|${word.hanzi}|${word.meaning}`;
const shuffle = items => [...items].sort(() => Math.random() - 0.5);
const makeQuiz = field => {
  const source = field === "hanzi" ? vocabulary.filter(word => [...word.hanzi].length === 1) : vocabulary;
  const words = shuffle([...new Map(source.map(word => [word[field], word])).values()]).slice(0, 10);
  return { field, words, options: shuffle([...Array(words.length).keys()]), selected: null, matched: new Set(), status: "", translations: [], ready: false, loading: null };
};
const quizzes = { characters: makeQuiz("hanzi"), phrases: makeQuiz("phrase"), sentences: makeQuiz("sentence") };
const writingWords = [...new Map(vocabulary.filter(word => [...word.hanzi].length === 1).map(word => [word.hanzi, word])).values()];
let writingWord = null;
let writingBag = [];
function nextUnlearnedWritingWord() {
  const available = writingWords.filter(word => !learnedCards.has(cardKey(word)));
  writingBag = writingBag.filter(word => available.some(candidate => candidate.hanzi === word.hanzi));
  if (!writingBag.length) writingBag = shuffle(available);
  return writingBag.pop() || null;
}
const originNotes = {
  "一": { icon: "━", story: "一 began as a single horizontal mark: one simple line for the idea of “one.”" },
  "人": { icon: "🚶", story: "人 is traditionally linked to the side view of a standing or walking person." },
  "大": { icon: "🧍", story: "大 evokes a person standing with arms stretched wide—an easy picture for “big.”" },
  "小": { icon: "✦", story: "小 suggests tiny marks or scattered specks: a visual memory for “small.”" },
  "水": { icon: "💧", story: "水 developed from flowing water, with side marks suggesting splashes or streams." },
  "火": { icon: "🔥", story: "火 is a pictorial reminder of rising flames and sparks." },
  "书": { icon: "✍️", story: "书 is associated with writing: a hand, brush, and written marks became the modern character for “book.”" },
  "门": { icon: "⛩️", story: "门 pictures a pair of doors or a gate, which is why it means “door.”" },
  "上": { icon: "⬆️", story: "上 is an indicator mark above a line: literally showing the idea of “up” or “on top.”" },
  "下": { icon: "⬇️", story: "下 is an indicator mark below a line: a visual cue for “down” or “under.”" },
  "中": { icon: "🎯", story: "中 shows a line passing through a central point: the idea of “middle” or “center.”" },
  "女": { icon: "👩", story: "女 comes from an old pictorial form of a kneeling woman; today it means “woman / female.”" },
  "手": { icon: "✋", story: "手 is a simplified picture of a hand, with fingers spreading from the palm." }
};
const breakdownGlossary = {
  "我":"I / me", "你":"you", "他":"he", "她":"she", "的":"shows possession", "很":"very", "不":"not", "没":"not / have not", "在":"at / in", "是":"am / is / are", "有":"have / there is", "一":"one / as soon as", "就":"then / right away", "到":"arrive / reach", "见":"see", "听":"hear", "想":"think / miss", "遇到":"encounter", "做完":"finish doing", "说":"speak", "看":"look / see", "回家":"go home", "学习":"study", "书":"book", "桌子":"table", "上":"on / above", "下":"under / below", "里":"inside", "外":"outside", "头":"head", "疼":"hurt / painful", "中文":"Chinese", "老师":"teacher", "朋友":"friend", "今天":"today", "明天":"tomorrow", "现在":"now", "请":"please", "了":"completed action", "吗":"question marker", "吧":"suggestion marker", "一起":"together", "和":"with / and", "离":"away from", "近":"near", "远":"far", "问题":"question", "工作":"work", "公司":"company", "学校":"school", "开会":"have a meeting", "笔记":"notes", "休息":"rest", "开心":"happy", "高兴":"glad", "难过":"sad", "生气":"angry", "担心":"worried", "紧张":"nervous", "轻松":"relaxed", "幸福":"blessed / happy", "感动":"moved", "失望":"disappointed", "安心":"at peace", "眼睛":"eyes", "耳朵":"ears", "鼻子":"nose", "嘴":"mouth", "手":"hand", "脚":"foot", "身体":"body", "肚子":"stomach", "腿":"leg", "脑子":"brain / mind", "心跳":"heartbeat", "很":"very"
};
const breakdownKeys = Object.keys(breakdownGlossary).sort((a, b) => b.length - a.length);
function breakDown(text) {
  const parts = []; let remaining = text.replace(/[。！？？，、]/g, "");
  while (remaining) {
    const token = breakdownKeys.find(key => remaining.startsWith(key)) || remaining[0];
    parts.push({ token, meaning: breakdownGlossary[token] || null });
    remaining = remaining.slice(token.length);
  }
  return parts;
}

function renderFilters() {
  filters.innerHTML = "";
  ["All words", "Character Writing", "Quiz: Characters", "Quiz: Phrases", "Quiz: Sentences", ...Object.keys(groups)].forEach(group => {
    const button = document.createElement("button"); button.type = "button"; button.textContent = group; button.className = group === selected ? "active" : "";
    button.onclick = () => { selected = group; renderFilters(); renderDeck(); };
    filters.append(button);
  });
}
function renderProgressFilters() {
  progressFilters.innerHTML = "";
  [["all", "All"], ["unlearned", "Unlearned"], ["learned", "Learned"]].forEach(([value, label]) => {
    const button = document.createElement("button"); button.type = "button"; button.textContent = label; button.className = value === progressFilter ? "active" : "";
    button.onclick = () => { progressFilter = value; renderProgressFilters(); renderDeck(); };
    progressFilters.append(button);
  });
}
function renderDeck() {
  deck.innerHTML = "";
  if (selected === "Character Writing") { progressFilters.hidden = true; renderWriting(); return; }
  const quizKind = selected === "Quiz: Characters" ? "characters" : selected === "Quiz: Phrases" ? "phrases" : selected === "Quiz: Sentences" ? "sentences" : null;
  progressFilters.hidden = Boolean(quizKind);
  if (quizKind) { renderQuiz(quizKind); return; }
  const visible = vocabulary.filter(v => (selected === "All words" || v.group === selected) && (progressFilter === "all" || (progressFilter === "learned" ? learnedCards.has(cardKey(v)) : !learnedCards.has(cardKey(v)))) && Object.values(v).join(" ").toLowerCase().includes(query));
  count.textContent = `${visible.length} ${visible.length === 1 ? "card" : "cards"}`;
  if (!visible.length) { deck.innerHTML = '<p class="empty">No study cards match that search.</p>'; return; }
  visible.forEach(word => {
    const card = template.content.firstElementChild.cloneNode(true);
    const cardId = cardKey(word);
    const learnedButton = card.querySelector(".learned");
    const updateLearnedState = () => {
      const isLearned = learnedCards.has(cardId);
      card.classList.toggle("is-learned", isLearned);
      learnedButton.textContent = isLearned ? "✓ Learned" : "Learned";
      learnedButton.setAttribute("aria-pressed", String(isLearned));
    };
    learnedButton.addEventListener("click", event => {
      event.stopPropagation();
      learnedCards.has(cardId) ? learnedCards.delete(cardId) : learnedCards.add(cardId);
      localStorage.setItem("mandarin-learned-cards", JSON.stringify([...learnedCards]));
      if (progressFilter === "all") updateLearnedState(); else renderDeck();
    });
    updateLearnedState();
    card.querySelector(".hanzi").textContent = word.hanzi; card.querySelector(".pinyin").textContent = word.pinyin;
    if ([...word.hanzi].length > 2) card.classList.add("compact-hanzi");
    if ([...word.hanzi].length > 4) card.classList.add("long-hanzi");
    card.querySelector(".meaning").textContent = word.meaning; card.querySelector(".phrase").textContent = word.phrase; card.querySelector(".sentence").textContent = word.sentence;
    card.querySelector(".phrase-pinyin").textContent = toPinyin(word.phrase);
    card.querySelector(".sentence-pinyin").textContent = toPinyin(word.sentence);
    const phraseEnglish = card.querySelector(".phrase-english");
    const sentenceEnglish = card.querySelector(".sentence-english");
    phraseEnglish.textContent = "English: translating…";
    sentenceEnglish.textContent = "English: translating…";
    let translationsLoaded = false;
    const loadTranslations = async () => {
      if (translationsLoaded) return;
      translationsLoaded = true;
      const [phraseTranslation, sentenceTranslation] = await Promise.all([translateToEnglish(word.phrase), translateToEnglish(word.sentence)]);
      phraseEnglish.textContent = `English: ${phraseTranslation}`;
      sentenceEnglish.textContent = `English: ${sentenceTranslation}`;
    };
    card.addEventListener("mouseenter", loadTranslations, { once: true });
    card.addEventListener("focus", loadTranslations, { once: true });
    card.querySelector(".speak").addEventListener("click", event => {
      event.stopPropagation();
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word.hanzi.replaceAll(" / ", "，"));
      utterance.lang = "zh-CN";
      utterance.voice = preferredMandarinVoice() || null;
      utterance.rate = 0.82;
      utterance.pitch = 0.76;
      window.speechSynthesis.speak(utterance);
    });
    card.addEventListener("click", () => {
      const wasRevealed = card.classList.contains("revealed");
      card.classList.toggle("revealed", !wasRevealed);
      card.classList.toggle("front-locked", wasRevealed);
      loadTranslations();
    });
    card.addEventListener("mouseleave", () => card.classList.remove("front-locked"));
    card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); card.classList.toggle("revealed"); } });
    deck.append(card);
  });
}
function renderWriting() {
  deck.innerHTML = "";
  if (!writingWord || learnedCards.has(cardKey(writingWord))) writingWord = nextUnlearnedWritingWord();
  if (!writingWord) {
    count.textContent = "Writing practice complete";
    deck.innerHTML = '<p class="empty">You have marked every available writing character as learned. Great work!</p>';
    return;
  }
  count.textContent = "Stroke-by-stroke practice";
  const guide = document.createElement("section"); guide.className = "writing-guide";
  const origin = originNotes[writingWord.hanzi] || { icon: "◌", story: "This character carries an old visual history that changed over many centuries." };
  guide.innerHTML = `<div id="stroke-canvas" class="stroke-canvas" aria-label="Animated stroke order"></div><div class="writing-copy"><p class="eyebrow">CHARACTER WRITING</p><h2>${writingWord.hanzi}</h2><p class="writing-pinyin">${writingWord.pinyin}</p><p class="writing-meaning">${writingWord.meaning}</p><div class="writing-actions"><button type="button" id="new-character">New character</button></div><p class="writing-note">Watch the lime strokes loop one by one as often as you like.</p></div><section class="origin-panel"><p class="eyebrow">ORIGIN & MEMORY</p><h3>Where the idea came from</h3><div class="origin-flow"><div class="origin-stage"><div class="origin-ancient">${writingWord.hanzi}</div><span>EARLY IDEA</span></div><span class="origin-arrow">→</span><div class="origin-stage"><div class="origin-concept">${origin.icon}</div><span>PICTURE</span></div><span class="origin-arrow">→</span><div class="origin-stage"><div class="origin-modern">${writingWord.hanzi}</div><span>MODERN FORM</span></div></div><p class="origin-story">${origin.story}</p><p class="origin-note">A simplified visual memory aid based on traditional character-origin explanations—not an exact oracle-bone reconstruction.</p></section>`;
  guide.innerHTML = `<div id="stroke-canvas" class="stroke-canvas" aria-label="Animated stroke order"></div><div class="writing-copy"><p class="eyebrow">CHARACTER WRITING</p><h2>${writingWord.hanzi}</h2><p class="writing-pinyin">${writingWord.pinyin}</p><p class="writing-meaning">${writingWord.meaning}</p><div class="writing-actions"><button type="button" id="new-character">New character</button></div><p class="writing-note">Watch the lime strokes loop one by one as often as you like.</p></div>`;
  deck.append(guide);
  const canvas = guide.querySelector("#stroke-canvas");
  canvas.id = `stroke-canvas-${Date.now()}`;
  const replay = () => {
    const target = canvas;
    if (!target || !window.HanziWriter) return;
    target.innerHTML = "";
    const writer = HanziWriter.create(canvas.id, writingWord.hanzi, { width: 300, height: 300, padding: 12, strokeColor: "#c8ef64", outlineColor: "#3b3d38", drawingColor: "#ff7f6a", delayBetweenStrokes: 260, delayBetweenLoops: 1000 });
    writer.loopCharacterAnimation({ delayBetweenLoops: 650, delayBetweenStrokes: 260 });
  };
  guide.querySelector("#new-character").onclick = () => { writingWord = nextUnlearnedWritingWord(); renderWriting(); };
  setTimeout(replay, 0);
}
function renderQuiz(kind) {
  deck.innerHTML = "";
  const quiz = quizzes[kind];
  if (!quiz.loading) {
    const translations = quiz.field === "hanzi" ? Promise.resolve(quiz.words.map(word => word.meaning)) : Promise.all(quiz.words.map(word => cleanChinese(word[quiz.field]) === word.hanzi ? word.meaning : translateToEnglish(word[quiz.field])));
    quiz.loading = translations.then(translations => {
      quiz.translations = translations; quiz.ready = true;
      if ((kind === "characters" && selected === "Quiz: Characters") || (kind === "phrases" && selected === "Quiz: Phrases") || (kind === "sentences" && selected === "Quiz: Sentences")) renderQuiz(kind);
    });
  }
  count.textContent = quiz.ready ? "10 matching questions" : "Preparing 10 questions…";
  const quizPanel = document.createElement("section");
  quizPanel.className = "quiz";
  const heading = document.createElement("div");
  heading.className = "quiz-heading";
  heading.innerHTML = `<div><p class="eyebrow">${kind === "characters" ? "CHARACTER" : kind === "phrases" ? "PHRASE" : "SENTENCE"} MATCHING QUIZ</p><h2>Match Chinese to English</h2></div><p>${quiz.matched.size} / 10 matched</p>`;
  if (!quiz.ready) { quizPanel.append(heading); const loading = document.createElement("p"); loading.className = "quiz-status"; loading.textContent = "Loading English translations…"; quizPanel.append(loading); deck.append(quizPanel); return; }
  const board = document.createElement("div"); board.className = "quiz-board";
  const left = document.createElement("div"); left.className = "quiz-column";
  const right = document.createElement("div"); right.className = "quiz-column";
  left.innerHTML = '<span class="back-label quiz-label">CHINESE + PINYIN</span>';
  right.innerHTML = '<span class="back-label quiz-label">ENGLISH MEANING</span>';
  quiz.words.forEach((word, index) => {
    const button = document.createElement("button"); button.type = "button"; button.className = `quiz-choice quiz-word ${quiz.selected === index ? "selected" : ""} ${quiz.matched.has(index) ? "correct" : ""}`;
    button.innerHTML = `<strong>${word[quiz.field]}</strong>${kind === "characters" ? "" : `<small>${displayPinyin(word, word[quiz.field])}</small>`}`;
    button.disabled = quiz.matched.has(index);
    button.onclick = () => { quiz.selected = index; quiz.status = "Now choose its English meaning."; renderQuiz(kind); };
    const row = document.createElement("div"); row.className = "quiz-chinese-row";
    const speak = document.createElement("button"); speak.type = "button"; speak.className = "quiz-speak"; speak.textContent = "♬"; speak.setAttribute("aria-label", "Hear pronunciation");
    speak.onclick = () => {
      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word[quiz.field]);
      utterance.lang = "zh-CN"; utterance.voice = preferredMandarinVoice() || null; utterance.rate = 0.82; utterance.pitch = 0.76;
      speechSynthesis.speak(utterance);
    };
    row.append(speak, button); left.append(row);
  });
  quiz.options.forEach(index => {
    const word = quiz.words[index];
    const button = document.createElement("button"); button.type = "button"; button.className = `quiz-choice ${quiz.matched.has(index) ? "correct dimmed" : ""}`; button.textContent = quiz.translations[index];
    button.disabled = quiz.matched.has(index);
    button.onclick = () => {
      if (quiz.selected === null) { quiz.status = "Choose a Chinese card first."; return renderQuiz(kind); }
      if (quiz.selected === index) { quiz.matched.add(index); quiz.selected = null; quiz.status = quiz.matched.size === 10 ? "Perfect — you matched them all! Refresh for a new quiz." : "Correct! Choose another Chinese card."; }
      else quiz.status = "Not quite — try another meaning.";
      renderQuiz(kind);
    };
    right.append(button);
  });
  const status = document.createElement("p"); status.className = `quiz-status ${quiz.status.startsWith("Not") ? "error" : ""}`; status.textContent = quiz.status;
  const newSet = document.createElement("button"); newSet.type = "button"; newSet.className = "new-quiz"; newSet.textContent = "New Set of Quiz";
  newSet.onclick = () => { quizzes[kind] = makeQuiz(quiz.field); renderQuiz(kind); };
  board.append(left, right); quizPanel.append(heading, board, status, newSet);
  if (quiz.matched.size === quiz.words.length) {
    const review = document.createElement("section"); review.className = "quiz-review";
    review.innerHTML = `<h3>Review & breakdown</h3><p>Use this to understand why each match was correct.</p>`;
    quiz.words.forEach((word, index) => {
      const text = word[quiz.field];
      const item = document.createElement("article"); item.className = "breakdown-item";
      const brokenParts = breakDown(text);
      const parts = brokenParts.map((part, partIndex) => `<span><b>${part.token}</b> (${toPinyin(part.token)}) = <i data-meaning="${partIndex}">${part.meaning || "translating…"}</i></span>`).join("");
      item.innerHTML = `<p><strong>${kind === "characters" ? "Character" : kind === "sentences" ? "Sentence" : "Phrase"}:</strong> ${quiz.translations[index]}</p><p><strong>Pinyin:</strong> ${displayPinyin(word, text)}</p><p><strong>Characters:</strong> ${text}</p><div class="breakdown-list">${parts}</div><p><strong>Meaning:</strong> ${quiz.translations[index]}</p>`;
      review.append(item);
      brokenParts.forEach(async (part, partIndex) => {
        if (part.meaning) return;
        const translation = await translateToEnglish(part.token);
        const target = item.querySelector(`[data-meaning="${partIndex}"]`);
        if (target) target.textContent = translation;
      });
    });
    quizPanel.append(review);
  }
  deck.append(quizPanel);
}
document.querySelector("#search").addEventListener("input", e => { query = e.target.value.trim().toLowerCase(); renderDeck(); });
document.querySelector("#shuffle").addEventListener("click", () => { vocabulary.sort(() => Math.random() - .5); renderDeck(); });
renderFilters(); renderProgressFilters(); renderDeck();
