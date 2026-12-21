// 음식 사진 검색어 (위키미디어 공용에서 사진을 찾을 때 쓰는 영어 검색어)
// 형식: 한국어 이름=영어 검색어;  (괄호 안 설명은 빼고 적어요)
var PHOTO_TERMS_RAW = "" +
"대파=green onion leek;깐 마늘=peeled garlic cloves;양파=onion bulb;감자=potato tuber;상추=lettuce leaves;사과=red apple fruit;바나나=banana fruit;딸기=strawberry fruit;귤=mandarin orange fruit;자른 수박=watermelon slice;" +
"돼지고기=raw pork meat;소고기=raw beef meat;닭고기=raw chicken meat;다진 고기=ground meat raw;햄·소시지=ham sausage;고등어=mackerel fish;오징어=squid seafood;새우=shrimp seafood;굴=oyster seafood;생선회=sashimi raw fish;" +
"달걀=chicken eggs;우유=glass of milk;요거트=yogurt bowl;치즈=cheese;버터=butter block;두부=tofu;밥=cooked white rice bowl;가래떡=garaetteok;식빵=white bread loaf;냉동만두=mandu dumplings;" +
"배추김치=baechu kimchi;깍두기=kkakdugi;나물무침=namul;멸치볶음=myeolchi bokkeum;국·찌개=Korean stew jjigae;고추장=gochujang;된장=doenjang;간장=soy sauce;고춧가루=gochugaru chili powder;참기름=sesame oil;" +
"케첩=ketchup;마요네즈=mayonnaise;굴소스=oyster sauce;쌈장=ssamjang;샐러드드레싱=salad dressing;남은 치킨=Korean fried chicken;남은 피자=pizza slice;남은 짜장면=jajangmyeon;남은 족발=jokbal;남은 떡볶이=tteokbokki;" +
"불고기=bulgogi;제육볶음=jeyuk bokkeum;갈비찜=galbijjim;구운 삼겹살=samgyeopsal;잡채=japchae;김밥=gimbap;비빔밥=bibimbap;김치찌개=kimchi jjigae;된장찌개=doenjang jjigae;미역국=miyeok guk;" +
"삼계탕=samgyetang;갈비탕=galbitang;순두부찌개=sundubu jjigae;부대찌개=budae jjigae;떡국=tteokguk;전=jeon pancake Korean;계란말이=gyeran mari;감자조림=gamja jorim;장조림=jangjorim;오징어볶음=ojingeo bokkeum;" +
"닭볶음탕=dakbokkeumtang;순대=sundae Korean sausage;김치볶음밥=kimchi fried rice;냉면=naengmyeon;보쌈=bossam;짬뽕=jjamppong;탕수육=tangsuyuk;볶음밥=fried rice;마파두부=mapo tofu;깐풍기=kkanpunggi;" +
"양장피=yangjangpi;고추잡채=gochu japchae;군만두=pan fried dumplings;유린기=yuringi;마라탕=malatang;꿔바로우=guobaorou;팔보채=palbochae;토마토 파스타=tomato pasta;크림 파스타=cream pasta;구운 스테이크=grilled steak;" +
"햄버거=hamburger;샌드위치=sandwich;샐러드=green salad;리조또=risotto;라자냐=lasagna;크림수프=cream soup;감자튀김=french fries;오믈렛=omelette;핫도그=hot dog;초밥=sushi;" +
"연어회=salmon sashimi;돈가스=tonkatsu;우동=udon;라멘=ramen;규동=gyudon;오야코동=oyakodon;가라아게=karaage;오코노미야키=okonomiyaki;타코야키=takoyaki;미소시루=miso soup;" +
"카레라이스=Japanese curry rice;소주=soju bottle;맥주=beer glass;생막걸리=makgeolli;살균막걸리=makgeolli;레드와인=red wine glass;화이트와인=white wine glass;스파클링와인=sparkling wine;위스키=whisky glass;사케=sake;" +
"약주=yakju;과실주=maesil liqueur;고량주=baijiu;베이컨=bacon;생소시지=raw sausages;대구=cod fish;생연어=salmon fish;꽃게·게=blue crab;랍스터=lobster;조개=clams;" +
"가리비=scallops;양배추=cabbage;당근=carrots;오이=cucumber;토마토=tomatoes;브로콜리=broccoli;시금치=spinach;깻잎=perilla leaves;버섯=mushrooms;고구마=sweet potato;" +
"무=Korean radish mu;애호박=aehobak zucchini;파프리카=bell peppers;포도=grapes;복숭아=peach fruit;수박=watermelon;배=Asian pear;감=persimmon fruit;키위=kiwifruit;블루베리=blueberries;" +
"레몬=lemon fruit;아보카도=avocado;망고=mango fruit;파인애플=pineapple;LA갈비=LA galbi;닭갈비=dakgalbi;수육=suyuk boiled pork;아귀찜=agujjim;해물찜=haemul jjim;찜닭=jjimdak;" +
"떡갈비=tteokgalbi;동그랑땡=donggeurangttaeng;곱창볶음=gopchang;오삼불고기=osam bulgogi;낙지볶음=nakji bokkeum;쭈꾸미볶음=jukkumi bokkeum;고등어조림=godeungeo jorim;갈치조림=galchi jorim;코다리조림=kodari jorim;두부조림=dubu jorim;" +
"어묵볶음=eomuk bokkeum;진미채볶음=jinmichae;시금치나물=sigeumchi namul;콩나물무침=kongnamul muchim;파전=pajeon;김치전=kimchijeon;라볶이=rabokki;약밥=yakbap;감자탕=gamjatang;뼈해장국=ppyeohaejangguk;" +
"순대국=sundaeguk;설렁탕=seolleongtang;곰탕=gomtang;육개장=yukgaejang;해장국=haejangguk;추어탕=chueotang;동태찌개=dongtae jjigae;청국장=cheonggukjang;콩나물국밥=kongnamul gukbap;식혜=sikhye;" +
"수정과=sujeonggwa;칼국수=kalguksu;수제비=sujebi;잔치국수=janchi guksu;비빔국수=bibim guksu;쫄면=jjolmyeon;콩국수=kongguksu;김말이=gimmari;분식 튀김=Korean twigim;닭강정=dakgangjeong;" +
"호떡=hotteok;붕어빵=bungeoppang;회덮밥=hoedeopbap;제육덮밥=jeyuk rice bowl;오므라이스=omurice;육회=yukhoe;물회=mulhoe;산낙지=sannakji;난자완스=nanjawanseu;유산슬=yusanseul;" +
"동파육=dongpo pork;마라샹궈=mala xiang guo;토마토달걀볶음=tomato egg stir fry;지삼선=di san xian;양꼬치=lamb skewers chuanr;딤섬=xiaolongbao;깐쇼새우=Korean Chinese chili shrimp;크림새우=cream shrimp fried;라조기=lajogi;춘권=spring rolls;" +
"짜장밥=jajangbap;잡채밥=japchae bap;울면=ulmyeon;간짜장=ganjjajang;훠궈=hot pot huoguo;까르보나라=spaghetti carbonara;알리오 올리오=aglio e olio;볼로네제 파스타=spaghetti bolognese;맥앤치즈=macaroni and cheese;뇨키=gnocchi;" +
"감바스=gambas al ajillo;라따뚜이=ratatouille;미트볼=meatballs;바비큐 립=barbecue ribs;풀드포크=pulled pork;함박스테이크=hambagu steak;그라탕=gratin;프렌치토스트=french toast;팬케이크=pancakes;와플=waffle;" +
"에그 베네딕트=eggs benedict;키쉬=quiche;시저 샐러드=caesar salad;감자 샐러드=potato salad;코울슬로=coleslaw;비프 스튜=beef stew;뵈프 부르기뇽=boeuf bourguignon;클램 차우더=clam chowder;미네스트로네=minestrone;굴라시=goulash;" +
"치킨 팟파이=chicken pot pie;슈니첼=schnitzel;피시 앤 칩스=fish and chips;치킨 텐더=chicken tenders;파에야=paella;가츠동=katsudon;텐동=tendon tempura rice bowl;오니기리=onigiri;유부초밥=inarizushi;장어덮밥=unadon;" +
"소바=soba noodles;야키소바=yakisoba;야키토리=yakitori;데리야키 치킨=teriyaki chicken;차완무시=chawanmushi;스키야키=sukiyaki;샤브샤브=shabu-shabu;오뎅탕=oden;고로케=korokke;에비후라이=ebi fry;" +
"치킨 난반=chicken nanban;튀김=tempura;팟타이=pad thai;쌀국수=pho;분짜=bun cha;미고렝=mie goreng;락사=laksa;분보후에=bun bo hue;똠얌꿍=tom yum goong;그린 커리=green curry;" +
"마사만 커리=massaman curry;카오팟=khao pad;팟카파오 덮밥=pad kra pao;나시고렝=nasi goreng;카오만가이=khao man gai;반미=banh mi;사테=satay;반쎄오=banh xeo;월남쌈=goi cuon;쏨땀=som tam;" +
"버터 치킨=butter chicken;치킨 티카 마살라=chicken tikka masala;달=dal lentil curry;팔락 파니르=palak paneer;타진=tajine;비리야니=biryani;탄두리 치킨=tandoori chicken;케밥=doner kebab;샤와르마=shawarma;쿠스쿠스=couscous;" +
"후무스=hummus;사모사=samosa;팔라펠=falafel;난=naan bread;타코=tacos;부리토=burrito;퀘사디아=quesadilla;엔칠라다=enchiladas;나초=nachos;슈하스코=churrasco;" +
"아레파=arepa;과카몰레=guacamole;칠리 콘 카르네=chili con carne;페이조아다=feijoada;엠파나다=empanadas;세비체=ceviche;생크림 케이크=cream cake;치즈케이크=cheesecake;티라미수=tiramisu;슈크림=cream puff;" +
"에그타르트=egg tart;푸딩=custard pudding;마카롱=macarons;크로와상=croissant;베이글=bagel;도넛=doughnut;머핀=muffin;쿠키=cookies;브라우니=brownies;인절미=injeolmi;" +
"약과=yakgwa;애플파이=apple pie;호박파이=pumpkin pie;아이스크림=ice cream;삼겹살=pork belly raw;오겹살=pork belly skin on;목살=pork neck meat;항정살=pork jowl;가브리살=pork cut raw;갈매기살=pork skirt meat;" +
"돼지 앞다리살=pork shoulder raw;돼지 뒷다리살=pork leg raw;돼지갈비=pork ribs raw;등갈비=pork back ribs;돼지 등심=pork loin;돼지 안심=pork tenderloin;돼지 사태=pork shank;돈가스용 돼지고기=pork cutlet raw;수육용 돼지고기=pork belly block;돼지 꼬리=pig tail;" +
"돼지 족=pig trotters;돼지 껍데기=pork skin;소 등심=beef sirloin;꽃등심=ribeye steak;채끝=beef striploin;소 안심=beef tenderloin;소갈비=beef short ribs;차돌박이=beef brisket sliced;우삼겹=beef short plate sliced;" +
"양지=beef brisket;사태=beef shank;아롱사태=beef shank;우둔=beef round;홍두깨=beef eye of round;설도=beef rump;부채살=beef flat iron;살치살=beef chuck flap;토시살=beef hanger steak;안창살=beef skirt steak;" +
"업진살=beef plate;치마살=beef flank;제비추리=beef cut raw;소 목심=beef chuck;스테이크용 소고기=raw beef steak;불고기용 소고기=thinly sliced beef;국거리 소고기=beef cubes raw;장조림용 소고기=beef round raw;샤브샤브용 소고기=shabu shabu beef;소꼬리=oxtail;" +
"우족=cow trotter;사골=beef bones soup;송아지고기=veal;양갈비=lamb chops;양 어깨살=lamb shoulder;양고기=lamb meat raw;염소고기=goat meat;다진 소고기=ground beef;다진 돼지고기=ground pork;다진 닭고기=ground chicken;" +
"다진 양고기=ground lamb;햄버거 패티=raw burger patties;떡갈비 반죽=tteokgalbi;동그랑땡 반죽=donggeurangttaeng;닭다리=chicken drumsticks;닭날개=chicken wings raw;닭봉=chicken drumettes;닭가슴살=chicken breast raw;닭안심=chicken tenderloin;닭다리살=chicken thigh raw;" +
"닭볶음탕용 닭=chicken pieces raw;닭목=chicken necks;닭발=chicken feet;닭똥집=chicken gizzards;통닭=whole raw chicken;삼계탕용 영계=whole young chicken;오리고기=whole duck raw;오리 가슴살=duck breast;칠면조=whole turkey raw;칠면조 가슴살=turkey breast;" +
"곱창=gopchang;대창=daechang;막창=makchang;소 양=beef tripe;천엽=beef omasum;소 간=beef liver;돼지 간=pork liver;염통=beef heart;우설=beef tongue;돼지 머리고기=pork head meat;" +
"족발=jokbal;훈제오리=smoked duck;편육=pyeonyuk;비엔나소시지=vienna sausages;프랑크소시지=frankfurter;핫도그 소시지=hot dog sausage;슬라이스 햄=sliced ham;샌드위치용 칠면조 햄=sliced turkey;로스트비프=roast beef sliced;통햄=whole ham;" +
"스팸=Spam canned meat;콘비프 통조림=corned beef can;프로슈토=prosciutto;하몽=jamon;살라미=salami;페퍼로니=pepperoni;초리소=chorizo;훈제 소시지=smoked sausage;육포=beef jerky;차슈=chashu pork;" +
"삼치=Spanish mackerel;꽁치=Pacific saury;전갱이=horse mackerel;방어=yellowtail fish;참치=tuna fish;장어=eel food;메기=catfish;청어=herring fish;정어리=sardines;숭어=mullet fish;" +
"전어=gizzard shad;연어=salmon fillet;송어=trout fish;대구살=cod fillet;광어=olive flounder;가자미=flounder fish;서대=sole fish;넙치=halibut fish;명태=Alaska pollock;동태=frozen pollock;" +
"우럭=rockfish;볼락=rockfish Sebastes;갈치=largehead hairtail;조기=yellow croaker;도미=sea bream;농어=sea bass;병어=pomfret;민어=brown croaker;아귀=monkfish;홍어=skate fish;" +
"가오리=stingray fish market;임연수=atka mackerel;코다리=half dried pollock;멸치=anchovy;빙어=smelt fish;도루묵=sailfin sandfish;양미리=sand lance fish;붕장어=conger eel;미꾸라지=loach fish;바지락=Manila clams;" +
"홍합=mussels;모시조개=clams;백합=hard clam;동죽=surf clam;석화=oysters in shell;깐 굴=shucked oysters;홍합살=mussel meat;바지락살=clam meat;키조개 관자=pen shell scallop;" +
"꼬막=cockles;새꼬막=cockles;피조개=ark clam;새조개=cockle Fulvia;맛조개=razor clams;재첩=corbicula clams;전복=abalone;소라=turban shell;고둥=sea snail food;대하=fleshy prawn;" +
"흰다리새우=whiteleg shrimp;새우살=peeled shrimp;꽃새우=prawns;단새우=sweet shrimp;민물새우=freshwater shrimp;가재=crayfish;한치=swordtip squid;꼴뚜기=beka squid;갑오징어=cuttlefish;오징어 몸통=squid tube;" +
"낙지=long arm octopus;문어=octopus;주꾸미=webfoot octopus;대게=snow crab;킹크랩=king crab;홍게=red snow crab;털게=horsehair crab;게살=crab meat;해삼=sea cucumber;멍게=sea squirt;" +
"성게알=sea urchin roe;개불=spoon worm;미더덕=warty sea squirt;명란젓=myeongnan jeot;창란젓=changnan jeot;오징어젓=squid jeotgal;새우젓=saeujeot;멸치젓=anchovy jeotgal;낙지젓=jeotgal;어리굴젓=oyster jeotgal;" +
"조개젓=clam jeotgal;황석어젓=jeotgal;날치알=tobiko;연어알=ikura;훈제연어=smoked salmon;어묵=eomuk fish cake;게맛살=crab stick;과메기=gwamegi;굴비=gulbi;반건조 오징어=dried squid;" +
"마른 멸치=dried anchovies;마른 오징어=dried squid;황태=hwangtae dried pollock;북어채=shredded dried pollock;쥐포=dried filefish;노가리=dried young pollock;건새우=dried shrimp;디포리=dried sardine;김=gim laver;미역=wakame;" +
"다시마=kombu;파래=sea lettuce;매생이=maesaengi;톳=hijiki;꼬시래기=gracilaria;참치캔=canned tuna;꽁치캔=canned saury;골뱅이캔=canned whelk;연어캔=canned salmon;고등어캔=canned mackerel;" +
"메추리알=quail eggs;오리알=duck eggs;유정란=brown eggs;구운 달걀=baked eggs Korean;삶은 달걀=boiled egg;삶은 메추리알=boiled quail eggs;달걀흰자=egg white;달걀노른자=egg yolk;액상 달걀=liquid egg;달걀찜=gyeranjjim;" +
"지단=jidan egg garnish;스크램블에그=scrambled eggs;프리타타=frittata;에그 샐러드=egg salad;에그노그=eggnog;저지방 우유=milk carton;무지방 우유=skim milk;락토프리 우유=lactose free milk;초코우유=chocolate milk;딸기우유=strawberry milk;" +
"바나나우유=banana milk;커피우유=coffee milk;산양유=goat milk;멸균우유=UHT milk;멸균 두유=soy milk;멸균 크림=cream carton;생크림=heavy cream;휘핑크림=whipped cream;식물성 휘핑크림=whipped topping;사워크림=sour cream;" +
"크렘프레슈=creme fraiche;버터밀크=buttermilk;하프앤하프=half and half cream;커피 크리머=coffee creamer;그릭요거트=greek yogurt;떠먹는 요거트=yogurt cup;마시는 요거트=drinking yogurt;요구르트=yakult;케피어=kefir;수제 요거트=homemade yogurt;" +
"무염버터=unsalted butter;가염버터=salted butter;발효버터=cultured butter;기 버터=ghee;마가린=margarine;허니버터 스프레드=honey butter;분유=milk powder;전지분유=whole milk powder;프로틴 파우더=whey protein powder;연유=condensed milk;" +
"무가당 연유=evaporated milk;체다치즈=cheddar cheese;파르메산 치즈=parmigiano reggiano;그라나 파다노=grana padano;페코리노 로마노=pecorino romano;만체고=manchego cheese;아시아고=asiago cheese;콩테=comte cheese;그뤼에르=gruyere cheese;에멘탈=emmental cheese;" +
"미모레트=mimolette;고다치즈=gouda cheese;에담치즈=edam cheese;하바티=havarti cheese;몬테레이 잭=monterey jack cheese;콜비잭=colby jack cheese;페퍼잭=pepper jack cheese;프로볼로네=provolone cheese;폰티나=fontina cheese;라클렛 치즈=raclette cheese;" +
"훈제 치즈=smoked cheese;슬라이스 치즈=sliced cheese;피자치즈=shredded mozzarella;스트링치즈=string cheese;할루미=halloumi;브리=brie cheese;까망베르=camembert;탈레지오=taleggio;에푸아스=epoisses cheese;염소치즈=goat cheese chevre;" +
"크림치즈=cream cheese;포션 크림치즈=cream cheese portion;고르곤졸라=gorgonzola;로크포르=roquefort cheese;스틸턴=stilton cheese;생모짜렐라=fresh mozzarella;부라타=burrata;보코치니=bocconcini;리코타=ricotta cheese;코티지치즈=cottage cheese;" +
"마스카포네=mascarpone;페타치즈=feta cheese;파니르=paneer;퀘소 프레스코=queso fresco;카테지 치즈=cottage cheese;치즈 소스=cheese sauce;요거트 드레싱=yogurt dressing;밀크티=milk tea bottle;라떼=iced latte cup;요거트 스무디=yogurt smoothie;" +
"아이스크림 믹스=ice cream base;연두부 계란찜=steamed egg tofu;옐로 머스터드=yellow mustard;디종 머스터드=dijon mustard;홀그레인 머스터드=wholegrain mustard;허니머스터드=honey mustard;타바스코=tabasco sauce;스리라차=sriracha;바비큐 소스=barbecue sauce;돈가스 소스=tonkatsu sauce;" +
"우스터 소스=worcestershire sauce;데리야키 소스=teriyaki sauce;스테이크 소스=steak sauce;칠리소스=chili sauce;스위트 칠리소스=sweet chili sauce;타르타르 소스=tartar sauce;사우전드 아일랜드=thousand island dressing;랜치 드레싱=ranch dressing;시저 드레싱=caesar dressing;참깨 드레싱=sesame dressing;" +
"오리엔탈 드레싱=soy dressing salad;발사믹 드레싱=balsamic vinaigrette;유자 드레싱=yuzu dressing;와사비 마요=wasabi mayonnaise;스리라차 마요=sriracha mayo;갈릭 디핑소스=garlic dipping sauce;토마토 파스타소스=tomato sauce jar;크림 파스타소스=cream sauce;로제 파스타소스=rose pasta sauce;알프레도 소스=alfredo sauce;" +
"바질 페스토=pesto;피자 소스=pizza sauce;살사 소스=salsa;치즈 딥 소스=cheese dip;홀랜다이즈 소스=hollandaise sauce;그레이비 소스=gravy;베샤멜 소스=bechamel sauce;치미추리=chimichurri;민트 소스=mint sauce;크랜베리 소스=cranberry sauce;" +
"홀스래디시=horseradish sauce;칵테일 소스=cocktail sauce;해선장=hoisin sauce;두반장=doubanjiang;춘장=chunjang;첨면장=sweet bean sauce;XO소스=XO sauce;라조장=chili bean sauce;마라 소스=mala sauce;고추기름=chili oil;" +
"짜장 소스=jajang sauce;칠리 오일=chili oil;피시소스=fish sauce;케찹 마니스=kecap manis;땅콩 소스=peanut sauce;사테 소스=satay sauce;그린 커리 페이스트=green curry paste;레드 커리 페이스트=red curry paste;똠얌 페이스트=tom yum paste;삼발 소스=sambal;" +
"하리사=harissa;와사비=wasabi;쯔유=tsuyu;폰즈=ponzu;장어 소스=unagi sauce;오코노미야키 소스=okonomiyaki sauce;타코야키 소스=takoyaki sauce;고마다레=goma dare sesame sauce;초고추장=chogochujang;양념치킨 소스=yangnyeom chicken sauce;" +
"불고기 양념=bulgogi marinade;갈비 양념=galbi marinade;닭갈비 양념=dakgalbi;떡볶이 소스=tteokbokki;비빔장=bibim sauce gochujang;비빔냉면 양념장=bibim naengmyeon;맛간장=soy sauce;멸치액젓=anchovy fish sauce;까나리액젓=sand lance fish sauce;굴비 양념장=Korean seasoning sauce;" +
"양념장=yangnyeomjang;맛술=mirin;요리술=cooking wine;사과식초=apple cider vinegar;현미식초=rice vinegar;발사믹 식초=balsamic vinegar;매실청=maesil syrup;유자청=yuja cha;레몬청=lemon syrup jar;생강청=ginger syrup;" +
"꿀=honey jar;메이플 시럽=maple syrup;올리고당=syrup bottle;물엿=mulyeot;초콜릿 시럽=chocolate syrup;카라멜 소스=caramel sauce;딸기잼=strawberry jam;블루베리잼=blueberry jam;사과잼=apple jam;마멀레이드=marmalade;" +
"땅콩버터=peanut butter;초코 스프레드=chocolate spread;올리브유=olive oil;식용유=vegetable oil bottle;포도씨유=grapeseed oil;카놀라유=canola oil;들기름=perilla oil;아보카도 오일=avocado oil;트러플 오일=truffle oil;갈릭 버터 소스=garlic butter;" +
"배추=napa cabbage;알배기배추=napa cabbage;청경채=bok choy;쑥갓=ssukgat;미나리=water dropwort minari;부추=garlic chives;쪽파=scallions;얼갈이배추=Korean cabbage greens;열무=yeolmu;케일=kale;" +
"근대=chard;아욱=Malva verticillata leaves;비름나물=amaranth leaves;취나물=chwinamul;곰취=gomchwi namul;냉이=naengi Korean food;달래=dallae Korean;쑥=ssuk mugwort;돌나물=dolnamul;참나물=chamnamul;" +
"고사리=gosari fernbrake;고구마순=goguma julgi;시래기=siraegi;우거지=ugeoji;양상추=iceberg lettuce;로메인=romaine lettuce;적상추=red leaf lettuce;치커리=chicory leaves;루꼴라=arugula;비타민=tatsoi;" +
"어린잎채소=baby leaf salad;적양배추=red cabbage;방울양배추=brussels sprouts;콜리플라워=cauliflower;콜라비=kohlrabi;비트=beetroot;연근=lotus root;우엉=burdock root;도라지=doraji root;더덕=deodeok root;" +
"생강=ginger root;마=nagaimo;순무=turnip;알타리무=chonggak radish;래디시=radishes;파스닙=parsnip;돼지감자=jerusalem artichoke;토란=taro;단호박=kabocha squash;늙은호박=pumpkin;" +
"쥬키니=zucchini;가지=eggplant;청양고추=green chili peppers;풋고추=green peppers chili;꽈리고추=shishito peppers;오이고추=green pepper;피망=green bell pepper;방울토마토=cherry tomatoes;대추토마토=grape tomatoes;옥수수=corn on the cob;" +
"완두콩=green peas;풋콩=edamame;강낭콩=kidney beans fresh;껍질콩=green beans;아스파라거스=asparagus;셀러리=celery;리크=leeks;죽순=bamboo shoots;통마늘=garlic bulbs;마늘종=garlic scapes;" +
"적양파=red onion;샬롯=shallots;햇양파=onions;자색 고구마=purple sweet potato;알감자=baby potatoes;콩나물=soybean sprouts;숙주=mung bean sprouts;새싹채소=microgreens;표고버섯=shiitake;느타리버섯=oyster mushroom;" +
"새송이버섯=king oyster mushroom;팽이버섯=enoki mushroom;양송이버섯=button mushrooms;목이버섯=wood ear mushroom;만가닥버섯=shimeji mushroom;송이버섯=matsutake;능이버섯=neungi mushroom;말린 표고버섯=dried shiitake;무말랭이=dried radish strips;말린 고사리=dried fernbrake;" +
"말린 나물=dried namul;바질=basil leaves;고수=coriander leaves;파슬리=parsley;로즈마리=rosemary herb;타임=thyme herb;민트=mint leaves;딜=dill herb;레몬그라스=lemongrass;오크라=okra;" +
"여주=bitter melon;아티초크=artichoke;자른 양배추=cut cabbage;자른 단호박=kabocha slices;손질한 채소 믹스=chopped vegetables;샐러드 팩=packaged salad;청사과=green apple;아오리 사과=green apple;신고배=Asian pear;서양배=pear fruit;" +
"단감=fuyu persimmon;홍시=ripe persimmon;곶감=gotgam dried persimmon;대봉감=hachiya persimmon;한라봉=hallabong;천혜향=citrus fruit;레드향=citrus fruit;황금향=citrus fruit;오렌지=orange fruit;자몽=grapefruit;" +
"라임=lime fruit;유자=yuzu fruit;금귤=kumquat;청귤=green tangerine;샤인머스캣=shine muscat grapes;거봉=kyoho grapes;캠벨포도=campbell early grapes;청포도=green grapes;체리=cherries;라즈베리=raspberries;" +
"블랙베리=blackberries;크랜베리=cranberries;오디=mulberry fruit;아로니아=aronia berries;구스베리=gooseberries;산딸기=wild raspberries;복분자=Korean black raspberry;백도=white peach;황도=yellow peach;천도복숭아=nectarine;" +
"자두=plums;살구=apricots;매실=maesil green plums;앵두=Prunus tomentosa fruit;대추=jujube fruit;석류=pomegranate;무화과=figs fruit;참외=oriental melon chamoe;멜론=melon fruit;머스크멜론=muskmelon;" +
"애플망고=apple mango;파파야=papaya;패션프루트=passion fruit;리치=lychee;용과=dragon fruit;망고스틴=mangosteen;람부탄=rambutan;두리안=durian;구아바=guava;스타프루트=starfruit carambola;" +
"코코넛=coconut;골드키위=golden kiwifruit;레드키위=red kiwifruit;다래=kiwiberry;몽키바나나=baby bananas;플랜틴=plantains;체리모야=cherimoya;페이조아=feijoa;모과=Chinese quince;오미자=omija berries;" +
"산수유=sansuyu;건포도=raisins;건자두=prunes;건망고=dried mango;건무화과=dried figs;건크랜베리=dried cranberries;건살구=dried apricots;건블루베리=dried blueberries;바나나칩=banana chips;코코넛칩=coconut chips;" +
"말린 사과칩=apple chips;자른 파인애플=pineapple chunks;자른 멜론=melon slices;자른 참외=chamoe sliced;깎은 사과=apple slices;깎은 배=pear slices;자른 망고=mango cubes;과일 컵=fruit cup;냉동 과일 믹스=frozen fruit;냉동 블루베리=frozen blueberries;" +
"냉동 딸기=frozen strawberries;냉동 망고=frozen mango;애플수박=small watermelon;흑수박=black watermelon;레몬 슬라이스=lemon slices;청견=kiyomi tangor;비파=loquat;포멜로=pomelo;키위베리=kiwiberry;블랙커런트=blackcurrants;" +
"하귤=natsumikan;짜장면=jajangmyeon;쟁반짜장=jajangmyeon;삼선짜장=jajangmyeon;유니짜장=jajangmyeon;사천짜장=jajangmyeon;삼선짬뽕=jjamppong;굴짬뽕=jjamppong;백짬뽕=jjamppong;차돌짬뽕=jjamppong;" +
"기스면=chicken noodle soup;중국냉면=cold noodles;우육면=beef noodle soup;탄탄면=dan dan noodles;도삭면=knife cut noodles daoxiao;뱡뱡면=biangbiang noodles;량피=liangpi;초우면=chow mein;마라 비빔면=mala noodles;짬뽕밥=jjamppong;" +
"마파두부밥=mapo tofu rice;잡탕밥=japtangbap;고추잡채밥=gochu japchae;유산슬밥=yusanseul;송이덮밥=mushroom rice bowl;새우볶음밥=shrimp fried rice;게살볶음밥=crab fried rice;XO볶음밥=fried rice;양주볶음밥=yangzhou fried rice;칠리새우=chili shrimp;" +
"멘보샤=shrimp toast;깐풍새우=kkanpung shrimp;깐풍육=kkanpunggi;탕수기=tangsuyuk;찹쌀탕수육=guobaorou;군만두=jiaozi pan fried;튀김만두=fried dumplings;꽃빵 튀김=fried mantou;빠스=basi sweet potato candied;짜춘권=spring rolls;" +
"오향장육=five spice beef;궁보계정=kung pao chicken;어향가지=fish fragrant eggplant;어향육슬=yuxiang shredded pork;회과육=twice cooked pork;경장육슬=jingjiang rousi;부추잡채=garlic chives stir fry;가지볶음=eggplant stir fry;청경채볶음=stir fried bok choy;마늘종볶음=garlic scapes stir fry;" +
"해파리냉채=jellyfish salad;오징어 냉채=squid salad;전가복=jeongabok;해삼주스=sea cucumber dish;류산슬=yusanseul;라조육=lajogi;마라롱샤=mala crayfish;북경오리=Peking duck;깐소육=fried pork chili;물만두=boiled dumplings;" +
"찐만두=steamed dumplings;교자=gyoza;하가우=har gow;샤오마이=shumai;차슈바오=char siu bao;꽃빵=mantou;월병=mooncake;공갈빵=Chinese hollow bread;산라탕=hot and sour soup;계란탕=egg drop soup;" +
"옥수수 스프=corn soup;완탕=wonton soup;훈툰=wonton soup;마라탕 국물=malatang;양고기 탕=lamb soup;우육탕=beef soup Chinese;중식 누룽지탕=sizzling rice soup";

var PHOTO_TERMS = {};
PHOTO_TERMS_RAW.split(';').forEach(function (pair) {
  var i = pair.indexOf('=');
  if (i > 0) PHOTO_TERMS[pair.slice(0, i).trim()] = pair.slice(i + 1).trim();
});
function photoTerm(name) {
  if (PHOTO_TERMS[name]) return PHOTO_TERMS[name];
  var base = name.replace(/\s*\(.*?\)\s*/g, '').trim();
  return PHOTO_TERMS[base] || null;
}

// 직접 확인한 사진 (위키미디어 파일 이름). 엉뚱한 사진이 나오는 음식은 여기에 추가하면 고정돼요.
var PHOTO_PINS = {
  '무': ['File:Korean radish (mu).jpg', 'File:Mu (Korean radish).jpg', 'File:Mu - Korean radish.jpg'],
  '고구마순': ['File:Goguma-julgi-bokkeum.jpg'],
  '돌나물': ['File:Dolnamul-ttangkong-salad.jpg', 'File:돌나물.JPG'],
  '시래기': ['File:Siraegi.jpg', 'File:Siraegi drying.jpg', 'File:Mucheong siraegi (drying Korean radish greens).jpg'],
  '우거지': ['File:Ugeoji.jpg', 'File:Ugeoji 1.jpg', 'File:Sagol-ugeoji-guk.jpg'],
  '오미자 (생)': ['File:Omija berries from different regions.jpg', 'File:Jilin Mt. Changbai omija berries.jpg'],
  '곰취': ['File:Dried gomchwi.jpg'],
  '달래': ['File:Dallae-ganjang.jpg', 'File:Dallae-doenjang-guk.jpg'],
  '김': ['File:Korean laver-Gim-01.jpg', 'File:Racks laver.jpg'],
  // 아래는 사진을 하나씩 눈으로 확인하고 고정한 음식이에요
  '대파': ["File:Korea welsh onion 10 February 2015.jpg", "File:Cebolleta-rafax.jpg", "File:신안 겨울대파.jpg"],
  '깐 마늘': ["File:Garlic.jpg", "File:Garlic Bulbs.jpg", "File:서산 9품 6쪽마늘.jpg"],
  '양파': ["File:Onions.jpg", "File:YellowOnions.jpg", "File:Two colors of onions.jpg"],
  '감자': ["File:Potatoes.jpg", "File:Russet potato cultivar with sprouts.jpg", "File:Patates.jpg"],
  '상추': ["File:Insalata lollo bionda.jpg", "File:Lactuca sativa 2.jpg"],
  '양배추': ["File:Cabbage and cross section on white.jpg", "File:Cabbage.jpg"],
  '당근': ["File:Carrots with stems.jpg", "File:Vegetable-Carrot-Bundle-wStalks.jpg", "File:Carrots of many colors.jpg"],
  '오이': ["File:초록색 오이.jpg", "File:CDC cuke2.jpg", "File:Kurkkuja.jpg"],
  '토마토': ["File:한국산 토마토.jpg", "File:Tomates cerises Luc Viatour.jpg", "File:Bright red tomato and cross section02.jpg"],
  '브로콜리': ["File:Broccoli and cross section edit.jpg", "File:Broccoli bunches.jpg", "File:Broccoli DSC00862.png"],
  '시금치': ["File:Spinach 1.jpg", "File:Spinach leaves.jpg", "File:시금치나물.JPG"],
  '깻잎': ["File:Perilla frutescens' foliage.jpg", "File:Kkaennip-kimchi and kkaennip-jangajji 2.jpg"],
  '버섯': ["File:Dried mushrooms.jpg", "File:Agaricus bisporus.jpg"],
  '고구마': ["File:한국산 고구마 20150313계절밥상 인사동점45.jpg", "File:5aday sweet potato.jpg", "File:Ipomoea batatasL ja01.jpg"],
  '사과': ["File:Red Apple.jpg", "File:Fuji apple.jpg", "File:Apples.jpg"],
  '바나나': ["File:Bananas.jpg", "File:Banana and cross section.jpg", "File:Bananas on countertop.JPG"],
  '딸기': ["File:Garden strawberry (Fragaria × ananassa) single2.jpg", "File:Garden strawberry (Fragaria × ananassa) halved.jpg", "File:Strawberries for sale at Mahabaleshwar.jpg"],
  '귤': ["File:Mandarin Oranges (Citrus Reticulata).jpg", "File:Oranges.png"],
  '자른 수박': ["File:Watermelon.jpg", "File:Watermelon seedless.jpg"],
  '수박 (통째)': ["File:Taiwan 2009 Tainan City Organic Farm Watermelon FRD 7962.jpg", "File:Watermelon seedless.jpg"],
  '포도': ["File:Grapes Angoor.JPG", "File:Abhar-iran.JPG", "File:Wine grapes.jpg"],
  '복숭아': ["File:Autumn Red peaches.jpg", "File:Flavorcrest peaches.jpg", "File:CutPeach.jpg"],
  '배': ["File:한국산 갈색 배.jpg", "File:Nashi pear.jpg"],
  '감': ["File:한국산 감.jpg", "File:Fuyu persimmon fruits, one cut open.jpg", "File:Fuyu Persimmon (Diospyros Kaki).jpg"],
  '레몬': ["File:Lemon.jpg", "File:Lemon-edit1.jpg", "File:Citrus limonum.JPG"],
  '키위': ["File:Kiwi aka.jpg", "File:Kiwifruit cross section.jpg"],
  '블루베리': ["File:Dish of blueberries.jpg", "File:Vaccinium fruits.JPG"],
  '아보카도': ["File:Avocado with cross section edit.jpg", "File:Avocado 20200130.jpg"],
  '돼지고기': ["File:Schweinebauch-2.jpg"],
  '소고기': ["File:Standing-rib-roast-MCB.jpg"],
  '닭고기': ["File:생닭고기.jpg"],
  '베이컨': ["File:Bacon (1).jpg", "File:Bacon in a pan.jpg"],
  '생소시지': ["File:Raw sausages.jpg"]
};


// 위키백과 사진도 엉뚱하게 나오는 음식은 여기에 이름을 넣으면 사진 칸이 숨겨져요.
var PHOTO_HIDE = [];
