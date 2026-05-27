export interface Hymn {
  id: number;
  number: number;
  title: string;
  category: 'Praise' | 'Worship' | 'Opening' | 'Closing';
  firstLine: string;
  lyrics: {
    verses: string[];
    chorus?: string;
    bridge?: string;
  };
  addedByAdmin?: boolean;
}

export const hymns: Hymn[] = [
  {
    id: 1,
    number: 1,
    title: 'Amazing Grace',
    category: 'Praise',
    firstLine: 'Amazing grace, how sweet the sound',
    lyrics: {
      verses: [
      "Amazing grace, how sweet the sound\nThat saved a wretch like me\nI once was lost, but now am found\nWas blind, but now I see",
      "Through many dangers, toils and snares\nI have already come\n'Tis grace hath brought me safe thus far\nAnd grace will lead me home",
      "When we've been there ten thousand years\nBright shining as the sun\nWe've no less days to sing God's praise\nThan when we first begun"
    ],
    chorus: 'Amazing grace, how sweet the sound'
    }
  },
  {
    id: 2,
    number: 2,
    title: 'Jesus Loves Me',
    category: 'Worship',
    firstLine: 'Jesus loves me, this I know',
    lyrics: {
      verses: [
      "Jesus loves me, this I know\nFor the Bible tells me so\nLittle ones to him belong\nThey are weak but he is strong",
      "Jesus loves me, he will stay\nClose beside me all the way\nIf I love him when I die\nHe will take me up on high"
    ],
      chorus: "Yes, Jesus loves me\nYes, Jesus loves me\nYes, Jesus loves me\nThe Bible tells me so"
    }
  },
  {
    id: 3,
    number: 3,
    title: 'How Great Thou Art',
    category: 'Praise',
    firstLine: 'O Lord my God, when I in awesome wonder',
    lyrics: {
      verses: [
        "O Lord my God, when I in awesome wonder\nConsider all the worlds thy hands have made\nI see the stars, I hear the mighty thunder\nThy power throughout the universe displayed",
        "When through the woods and forest glades I wander\nAnd hear the birds sing sweetly in the trees\nWhen I look down from lofty mountain grandeur\nAnd hear the brook and feel the gentle breeze",
        "But when I think that God, his Son not sparing\nSent him to die, I scarce can take it in\nThat on the cross, my burden gladly bearing\nHe bled and died to take away my sin"
      ],
      chorus: "Then sings my soul, my Saviour God to thee\nHow great thou art, how great thou art\nThen sings my soul, my Saviour God to thee\nHow great thou art, how great thou art"
    }
  },
  {
    id: 4,
    number: 4,
    title: 'Great Is Thy Faithfulness',
    category: 'Worship',
    firstLine: 'Great is thy faithfulness, O God my Father',
    lyrics: {
      verses: [
        "Great is thy faithfulness, O God my Father\nThere is no shadow of turning with thee\nThou changest not, thy compassions they fail not\nAs thou hast been thou forever shalt be",
        "Summer and winter and springtime and harvest\nSun, moon and stars in their courses above\nJoin with all nature in manifold witness\nTo thy great faithfulness, mercy and love",
        "Pardon for sin and a peace that endureth\nThine own dear presence to cheer and to guide\nStrength for today and bright hope for tomorrow\nBlessings all mine with ten thousand beside"
      ],
      chorus: "Great is thy faithfulness\nGreat is thy faithfulness\nMorning by morning new mercies I see\nAll I have needed thy hand hath provided\nGreat is thy faithfulness, Lord unto me"
    }
  },
  {
    id: 5,
    number: 5,
    title: 'O Come, All Ye Faithful',
    category: 'Opening',
    firstLine: 'O come, all ye faithful, joyful and triumphant',
    lyrics: {
      verses: [
        "O come, all ye faithful, joyful and triumphant\nO come ye, O come ye to Bethlehem\nCome and behold him, born the King of angels",
        "Sing, choirs of angels, sing in exultation\nSing, all ye citizens of heaven above\nGlory to God, in the highest glory",
        "Yea, Lord, we greet thee, born this happy morning\nJesus, to thee be all glory given\nWord of the Father, now in flesh appearing"
      ],
      chorus: "O come, let us adore him\nO come, let us adore him\nO come, let us adore him\nChrist the Lord"
    }
  },
  {
    id: 6,
    number: 6,
    title: 'What A Friend We Have In Jesus',
    category: 'Worship',
    firstLine: 'What a friend we have in Jesus',
    lyrics: {
      verses: [
        "What a friend we have in Jesus\nAll our sins and griefs to bear\nWhat a privilege to carry\nEverything to God in prayer",
        "Have we trials and temptations?\nIs there trouble anywhere?\nWe should never be discouraged\nTake it to the Lord in prayer",
        "Are we weak and heavy laden?\nCumbered with a load of care?\nPrecious Saviour, still our refuge\nTake it to the Lord in prayer"
      ],
      chorus: "Take it to the Lord in prayer"
    }
  },
  {
    id: 7,
    number: 7,
    title: 'Blessed Assurance',
    category: 'Praise',
    firstLine: 'Blessed assurance, Jesus is mine',
    lyrics: {
      verses: [
        "Blessed assurance, Jesus is mine\nO what a foretaste of glory divine\nHeir of salvation, purchase of God\nBorn of his Spirit, washed in his blood",
        "Perfect submission, perfect delight\nVisions of rapture now burst on my sight\nAngels descending bring from above\nEchoes of mercy, whispers of love",
        "Perfect submission, all is at rest\nI in my Saviour am happy and blessed\nWatching and waiting, looking above\nFilled with his goodness, lost in his love"
      ],
      chorus: "This is my story, this is my song\nPraising my Saviour all the day long\nThis is my story, this is my song\nPraising my Saviour all the day long"
    }
  },
  {
    id: 8,
    number: 8,
    title: 'Jesus Christ Is Risen Today',
    category: 'Praise',
    firstLine: 'Jesus Christ is risen today, Alleluia',
    lyrics: {
      verses: [
        "Jesus Christ is risen today, Alleluia\nOur triumphant holy day, Alleluia\nWho did once upon the cross, Alleluia\nSuffer to redeem our loss, Alleluia",
        "Hymns of praise then let us sing, Alleluia\nUnto Christ our heavenly King, Alleluia\nWho endured the cross and grave, Alleluia\nSinners to redeem and save, Alleluia",
        "But the pains which he endured, Alleluia\nOur salvation have procured, Alleluia\nNow above the sky he's King, Alleluia\nWhere the angels ever sing, Alleluia"
      ],
      chorus: "Alleluia, Alleluia, Alleluia"
    }
  },
  {
    id: 9,
    number: 9,
    title: 'Rock of Ages',
    category: 'Worship',
    firstLine: 'Rock of ages, cleft for me',
    lyrics: {
      verses: [
        "Rock of ages, cleft for me\nLet me hide myself in thee\nLet the water and the blood\nFrom thy riven side which flowed\nBe of sin the double cure\nSave me from its guilt and power",
        "Not the labors of my hands\nCan fulfill thy law's demands\nCould my zeal no respite know\nCould my tears forever flow\nAll for sin could not atone\nThou must save and thou alone",
        "While I draw this fleeting breath\nWhen my eyelids close in death\nWhen I soar to worlds unknown\nSee thee on thy judgment throne\nRock of ages cleft for me\nLet me hide myself in thee"
      ],
      chorus: "Rock of ages, cleft for me"
    }
  },
  {
    id: 10,
    number: 10,
    title: 'It Is Well With My Soul',
    category: 'Closing',
    firstLine: 'When peace like a river attendeth my way',
    lyrics: {
      verses: [
        "When peace like a river attendeth my way\nWhen sorrows like sea billows roll\nWhatever my lot, thou hast taught me to say\nIt is well, it is well with my soul",
        "Though Satan should buffet, though trials should come\nLet this blessed assurance control\nThat Christ hath regarded my helpless estate\nAnd hath shed his own blood for my soul",
        "He lives, O the bliss of this glorious thought\nMy sin, not in part but the whole\nIs nailed to the cross and I bear it no more\nPraise the Lord, praise the Lord, O my soul"
      ],
      chorus: "It is well with my soul"
    }
  },
  {
    id: 11,
    number: 11,
    title: 'Holy, Holy, Holy',
    category: 'Opening',
    firstLine: 'Holy, holy, holy, Lord God Almighty',
    lyrics: {
      verses: [
        "Holy, holy, holy, Lord God Almighty\nEarly in the morning our song shall rise to thee\nHoly, holy, holy, merciful and mighty\nGod in three persons, blessed Trinity",
        "Holy, holy, holy, all the saints adore thee\nCasting down their golden crowns around the glassy sea\nCherubim and seraphim falling down before thee\nWho wert, and art, and evermore shall be",
        "Holy, holy, holy, though the darkness hide thee\nThough the eye of sinful man thy glory may not see\nOnly thou art holy, there is none beside thee\nPerfect in power, in love and purity"
      ],
      chorus: "God in three persons, blessed Trinity"
    }
  },
  {
    id: 12,
    number: 12,
    title: 'Crown Him with Many Crowns',
    category: 'Praise',
    firstLine: 'Crown him with many crowns, the Lamb upon his throne',
    lyrics: {
      verses: [
        "Crown him with many crowns, the Lamb upon his throne\nHark how the heavenly anthem drowns all music but its own\nAwake my soul and sing of him who died for thee\nAnd hail him as thy matchless King through all eternity",
        "Crown him the Son of God before the worlds began\nAnd ye who tread his footsteps in the dusk of life shall scan\nThe glory of the coming King and catch a gleam of light\nFrom those bright crowns of majesty which he shall ever wear",
        "Crown him the Lord of love; behold his hands and side\nRich wounds, yet visible above, in beauty glorified\nAll hail Redeemer, hail, for thou hast died for me\nThy praise and glory shall not fail throughout eternity"
      ],
      chorus: "Crown him the Lord of life"
    }
  },
  {
    id: 13,
    number: 13,
    title: 'Jesus, Lover of My Soul',
    category: 'Worship',
    firstLine: 'Jesus, lover of my soul, let me to thy bosom fly',
    lyrics: {
      verses: [
        "Jesus, lover of my soul, let me to thy bosom fly\nWhile the nearer waters roll, while the tempest still is high\nHide me, O my Saviour hide, till the storm of life is past\nSafe into the haven guide, O receive my soul at last",
        "Other refuge have I none, hangs my helpless soul on thee\nLeave, ah leave me not alone, still support and comfort me\nAll my trust on thee is stayed, all my help from thee I bring\nCover my defenseless head with the shadow of thy wing",
        "Wilt thou not regard my call? Wilt thou not accept my prayer?\nLo I sink, I faint, I fall, Lo on thee I cast my care\nReach me out thy gracious hand, while I of thy strength receive\nHoping against hope I stand, dying, yet by thee I live"
      ],
      chorus: "Receive my soul at last"
    }
  },
  {
    id: 14,
    number: 14,
    title: 'All Creatures of Our God and King',
    category: 'Praise',
    firstLine: 'All creatures of our God and King',
    lyrics: {
      verses: [
        "All creatures of our God and King\nLift up your voice and with us sing\nAlleluia, Alleluia\nThou burning sun with golden beam\nThou silver moon with softer gleam",
        "O praise him, Alleluia\nThou rushing wind that art so strong\nYe clouds that sail in heaven along\nO praise him, Alleluia",
        "Let all things their Creator bless\nAnd all things cry aloud express\nAdoration, celebration\nRaising hymns of gratitude and praise\nInfinite, eternal, everlasting days"
      ],
      chorus: "O praise him, Alleluia"
    }
  },
  {
    id: 15,
    number: 15,
    title: 'Doxology',
    category: 'Closing',
    firstLine: 'Praise God from whom all blessings flow',
    lyrics: {
      verses: [
        "Praise God from whom all blessings flow\nPraise him all creatures here below\nPraise him above ye heavenly host\nPraise Father, Son and Holy Ghost"
      ],
      chorus: "Praise God from whom all blessings flow"
    }
  },
  {
    id: 16,
    number: 16,
    title: 'Fairest Lord Jesus',
    category: 'Worship',
    firstLine: 'Fairest Lord Jesus, Ruler of all nature',
    lyrics: {
      verses: [
        "Fairest Lord Jesus, Ruler of all nature\nO thou of God and man the Son\nThee will I cherish, thee will I honor\nThou my soul's glory, joy and crown",
        "Fair is the sunshine, fairer still the moonlight\nAnd all the twinkling, starry host\nJesus shines brighter, Jesus shines purer\nThan all the angels heaven can boast",
        "Beautiful Saviour, Lord of the nations\nSon of God and Son of man\nGlory and honor, praise, adoration\nNow and forevermore be thine"
      ],
      chorus: "Thou my soul's glory, joy and crown"
    }
  },
  {
    id: 17,
    number: 17,
    title: 'O God Our Help in Ages Past',
    category: 'Opening',
    firstLine: 'O God our help in ages past',
    lyrics: {
      verses: [
        "O God our help in ages past\nOur hope for years to come\nOur shelter from the stormy blast\nAnd our eternal home",
        "Under the shadow of thy throne\nThy saints have dwelt secure\nSufficient is thine arm alone\nAnd our defense is sure",
        "Before the hills in order stood\nOr earth received her frame\nFrom everlasting thou art God\nTo endless years the same"
      ],
      chorus: "O God our help in ages past"
    }
  },
  {
    id: 18,
    number: 18,
    title: 'Joyful, Joyful We Adore Thee',
    category: 'Praise',
    firstLine: 'Joyful, joyful we adore thee',
    lyrics: {
      verses: [
        "Joyful, joyful we adore thee\nGod of glory, Lord of love\nHearts unfold like flowers before thee\nOpening to the sun above",
        "All thy works with joy surround thee\nEarth and heaven reflect thy rays\nStars and angels sing around thee\nCenter of unbroken praise",
        "Thou art giving and forgiving\nEver blessing, ever blest\nWellspring of the joy of living\nOcean depth of happy rest"
      ],
      chorus: "God of glory, Lord of love"
    }
  },
  {
    id: 19,
    number: 19,
    title: 'O Love That Wilt Not Let Me Go',
    category: 'Worship',
    firstLine: 'O Love that wilt not let me go',
    lyrics: {
      verses: [
        "O Love that wilt not let me go\nI rest my weary soul in thee\nI give thee back the life I owe\nThat in thy ocean depths its flow\nMay richer, fuller be",
        "O Light that followest all my way\nI yield my flickering torch to thee\nMy heart restores its borrowed ray\nThat in thy sunshine's blaze its day\nMay brighter, fairer be",
        "O Joy that seekest me through pain\nI cannot close my heart to thee\nI trace the rainbow through the rain\nAnd feel the promise is not vain\nThat morn shall tearless be"
      ],
      chorus: "I rest my weary soul in thee"
    }
  },
  {
    id: 20,
    number: 20,
    title: 'Jesus Shall Reign',
    category: 'Closing',
    firstLine: 'Jesus shall reign where\'er the sun',
    lyrics: {
      verses: [
        "Jesus shall reign where'er the sun\nDoth its successive journeys run\nHis kingdom stretch from shore to shore\nTill moons shall wax and wane no more",
        "For him shall endless prayer be made\nAnd praises throng to crown his head\nHis name like sweet perfume shall rise\nWith every morning sacrifice",
        "People and realms of every tongue\nDwell on his love with sweetest song\nAnd infant voices shall proclaim\nTheir early blessings on his name"
      ],
      chorus: "Jesus shall reign, Jesus shall reign"
    }
  },
  {
    id: 21,
    number: 21,
    title: 'Abide With Me',
    category: 'Closing',
    firstLine: 'Abide with me, fast falls the eventide',
    lyrics: {
      verses: [
        "Abide with me, fast falls the eventide\nThe darkness deepens, Lord with me abide\nWhen other helpers fail and comforts flee\nHelp of the helpless, O abide with me",
        "Swift to its close ebbs out life's little day\nEarth's joys grow dim, its glories pass away\nChange and decay in all around I see\nO Thou who changest not, abide with me",
        "I need thy presence every passing hour\nWhat but thy grace can foil the tempter's power?\nWho like thyself my guide and stay can be?\nThrough cloud and sunshine, Lord, abide with me"
      ],
      chorus: "Abide with me"
    }
  },
  {
    id: 22,
    number: 22,
    title: 'Just As I Am',
    category: 'Worship',
    firstLine: 'Just as I am, without one plea',
    lyrics: {
      verses: [
        "Just as I am, without one plea\nBut that thy blood was shed for me\nAnd that thou bidest me come to thee\nO Lamb of God, I come, I come",
        "Just as I am, and waiting not\nTo rid my soul of one dark blot\nTo thee whose blood can cleanse each spot\nO Lamb of God, I come, I come",
        "Just as I am, poor, wretched, blind\nSight, riches, healing of the mind\nYea, all I need in thee to find\nO Lamb of God, I come, I come"
      ],
      chorus: "O Lamb of God, I come, I come"
    }
  },
  {
    id: 23,
    number: 23,
    title: 'There Is a Fountain',
    category: 'Praise',
    firstLine: 'There is a fountain filled with blood',
    lyrics: {
      verses: [
        "There is a fountain filled with blood\nDrawn from Immanuel's veins\nAnd sinners plunged beneath that flood\nLose all their guilty stains",
        "The dying thief rejoiced to see\nThat fountain in his day\nAnd there may I, as vile as he\nWash all my sins away",
        "Dear dying Lamb, thy precious blood\nShall never lose its power\nTill all the ransomed church of God\nBe saved to sin no more"
      ],
      chorus: "There is a fountain filled with blood"
    }
  },
  {
    id: 24,
    number: 24,
    title: 'I Have Decided to Follow Jesus',
    category: 'Opening',
    firstLine: 'I have decided to follow Jesus',
    lyrics: {
      verses: [
        "I have decided to follow Jesus\nNo turning back, no turning back",
        "Though none go with me, still I will follow\nNo turning back, no turning back",
        "My cross I'll carry, till I see Jesus\nNo turning back, no turning back"
      ],
      chorus: "No turning back, no turning back"
    }
  },
  {
    id: 25,
    number: 25,
    title: 'O For a Thousand Tongues to Sing',
    category: 'Praise',
    firstLine: 'O for a thousand tongues to sing',
    lyrics: {
      verses: [
        "O for a thousand tongues to sing\nMy great Redeemer's praise\nThe glories of my God and King\nThe triumphs of his grace",
        "My gracious Master and my God\nAssist me to proclaim\nTo spread through all the earth abroad\nThe honors of thy name",
        "Jesus, the name that charms our fears\nThat bids our sorrows cease\n'Tis music in the sinner's ears\n'Tis life and health and peace"
      ],
      chorus: "My great Redeemer's praise"
    }
  },
  {
    id: 26,
    number: 26,
    title: 'Victory In Jesus',
    category: 'Praise',
    firstLine: 'I heard an old, old story',
    lyrics: {
      verses: [
        "I heard an old, old story\nHow a Savior came from glory\nHow he gave his life on Calvary\nTo save a wretch like me",
        "I heard about his groaning\nOf his precious blood's atoning\nThen I repented of the wrong\nI'd do and now I sing this song",
        "I heard about his healing\nOf his cleansing power revealing\nHow he made the lame to walk again\nAnd caused the blind to see"
      ],
      chorus: "O victory in Jesus, my Savior forever\nHe sought me and bought me with his redeeming blood\nHe loved me ere I knew him, and all my love is due him\nHe plunged me to victory beneath the cleansing flood"
    }
  },
  {
    id: 27,
    number: 27,
    title: 'Great Is the Lord',
    category: 'Worship',
    firstLine: 'Great is the Lord, he is holy and just',
    lyrics: {
      verses: [
        "Great is the Lord, he is holy and just\nBy his power all things are sustained\nIn his hand is strength for all mankind\nHis covenant ever remains",
        "Sing your rejoicing, sing out your praise\nTo the Lord, the Almighty King\nAll his creation sings with gladness\nAnd the chorus of angels ring",
        "Great is the Lord, he is worthy of praise\nWith one voice the whole earth will shout\nHear now the sound of our God drawing nigh\nHis kingdom will surely break out"
      ],
      chorus: "Great is the Lord"
    }
  },
  {
    id: 28,
    number: 28,
    title: 'Be Thou My Vision',
    category: 'Worship',
    firstLine: 'Be thou my vision, O Lord of my heart',
    lyrics: {
      verses: [
        "Be thou my vision, O Lord of my heart\nNaught be all else to me, save that thou art\nThou my best thought by day and by night\nWaking or sleeping, thy presence my light",
        "Be thou my wisdom, and thou my true word\nI ever with thee and thou with me, Lord\nThou my great Father, I thy true son\nThou in me dwelling, and I with thee one",
        "Be thou my battle shield, sword for the fight\nBe thou my dignity, thou my delight\nThou my soul's shelter, thou my high tower\nRaise thou me heavenward, O Power of powers"
      ],
      chorus: "Be thou my vision, O Lord of my heart"
    }
  },
  {
    id: 29,
    number: 29,
    title: 'Praise God From Whom',
    category: 'Closing',
    firstLine: 'Praise God from whom all blessings flow',
    lyrics: {
      verses: [
        "Praise God from whom all blessings flow\nPraise him all creatures here below\nPraise him above ye heavenly host\nPraise Father, Son and Holy Ghost",
        "When all thy mercies, O my God\nMy rising soul surveys\nTransported with the view I'm lost\nIn wonder, love and praise"
      ],
      chorus: "Praise God from whom all blessings flow"
    }
  },
  {
    id: 30,
    number: 30,
    title: 'I Love Thy Kingdom, Lord',
    category: 'Opening',
    firstLine: 'I love thy kingdom, Lord',
    lyrics: {
      verses: [
        "I love thy kingdom, Lord\nThe house of thine abode\nThe church our blest Redeemer saved\nWith his own precious blood",
        "For her my tears shall fall\nFor her my prayers ascend\nTo her my cares and toils be given\nTill toils and cares shall end",
        "Beyond my highest joys\nI prize her heavenly ways\nHer sweet communion, solemn vows\nHer hymns of love and praise"
      ],
      chorus: "I love thy kingdom, Lord"
    }
  }
];
