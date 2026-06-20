import { useState, useEffect } from "react";

const ALL_QUESTIONS = [
  // === CHAPTER 22 — THE NEW ERA ===
  {
    chapter: "22 – The New Era",
    type: "mc",
    q: "Harding's Teapot Dome scandal involved which of the following?",
    options: ["Illegal wiretapping of Democrats", "Secret leasing of naval oil reserves to private companies", "Sale of military weapons to foreign powers", "Embezzlement from the Federal Reserve"],
    answer: 1,
    explain: "Teapot Dome was the most infamous corruption scandal of the Harding era — the secret leasing of government oil reserves in exchange for bribes."
  },
  {
    chapter: "22 – The New Era",
    type: "mc",
    q: "Which of these best defines Coolidge's governing philosophy?",
    options: ["\"The only thing we have to fear is fear itself\"", "\"The chief business of the American people is business\"", "\"Ask not what your country can do for you\"", "\"Government is the problem, not the solution\""],
    answer: 1,
    explain: "Coolidge summarised his pro-business, laissez-faire approach with this phrase, which became synonymous with 1920s Republican government."
  },
  {
    chapter: "22 – The New Era",
    type: "mc",
    q: "The National Origins Act of 1924 was designed primarily to:",
    options: ["Encourage immigration from Eastern Europe", "Limit immigration using 1890 population data as a baseline", "Grant citizenship to all residents born in US territories", "Expand the number of visas available to skilled workers"],
    answer: 1,
    explain: "The 1890 baseline was deliberately chosen to favour northern European immigrants and effectively exclude southern/eastern Europeans, Asians, and Latin Americans."
  },
  {
    chapter: "22 – The New Era",
    type: "mc",
    q: "The Scopes Trial of 1925 was fundamentally a conflict between:",
    options: ["Labour unions and industrial corporations", "Biblical literalism and evolutionary science", "Racial segregation and civil rights", "Isolationism and American interventionism"],
    answer: 1,
    explain: "John Scopes was tried for teaching evolution in Tennessee, producing a national confrontation between Clarence Darrow (modernism) and William Jennings Bryan (fundamentalism)."
  },
  {
    chapter: "22 – The New Era",
    type: "mc",
    q: "The Harlem Renaissance was made possible largely by:",
    options: ["The end of Prohibition freeing Black jazz musicians to perform publicly", "The Great Migration, which concentrated Black Americans in northern cities", "Federal government arts funding under the New Deal", "The NAACP's founding of a cultural arts programme"],
    answer: 1,
    explain: "The Great Migration brought hundreds of thousands of Black southerners to New York, creating the critical mass in Harlem that produced the literary and artistic explosion."
  },
  {
    chapter: "22 – The New Era",
    type: "mc",
    q: "The flapper was a symbol of the 1920s, but historians note she primarily represented:",
    options: ["Poor urban women asserting economic independence", "All American women regardless of class or race", "Young, white, middle-class women — a partial and misleading symbol", "First-generation immigrant women rejecting old-world traditions"],
    answer: 2,
    explain: "The flapper image was largely inaccessible to working-class and minority women, for whom outside employment was economic necessity, not cultural liberation."
  },
  {
    chapter: "22 – The New Era",
    type: "mc",
    q: "Marcus Garvey's UNIA promoted which of the following ideals?",
    options: ["Integration into white American institutions through legal action", "Black nationalism, racial pride, and Pan-Africanism", "Nonviolent direct action modelled on Gandhi's campaign in India", "Communist revolution and class solidarity across racial lines"],
    answer: 1,
    explain: "Garvey built the largest Black nationalist organisation in the world, advocating racial pride, Black economic self-sufficiency, and return to Africa."
  },
  {
    chapter: "22 – The New Era",
    type: "id",
    q: "Who was Alain Locke, and what did \"The New Negro\" mean?",
    answer: "Alain Locke edited the 1925 anthology The New Negro, declaring the end of Black subservience and asserting a new generation's pride, cultural autonomy, and demand for self-definition — positioning Harlem as the capital of a new Black cultural consciousness.",
  },
  {
    chapter: "22 – The New Era",
    type: "id",
    q: "Why did the 1920s represent a 'culture war,' and what were the main battlegrounds?",
    answer: "The 1920s saw deep conflict between modernists vs fundamentalists (Scopes Trial), nativists vs immigrants (National Origins Act), white supremacists vs Black cultural assertion (KKK vs Harlem Renaissance), traditionalists vs the 'New Woman,' and Prohibitionists vs urban jazz-club culture. These were not abstract — they produced legislation, massacres, and mob violence.",
  },

  // === CHAPTER 23 — THE GREAT DEPRESSION ===
  {
    chapter: "23 – The Great Depression",
    type: "mc",
    q: "The stock market crash of October 1929 is best understood as:",
    options: ["The sole cause of the Great Depression", "A trigger that exposed deeper structural weaknesses already present", "A minor event inflated by media hysteria", "The result of federal overregulation of the banking sector"],
    answer: 1,
    explain: "The crash triggered the Depression but only because it revealed pre-existing weaknesses: extreme inequality, saturated consumer markets, agricultural crisis, and a fragile banking system."
  },
  {
    chapter: "23 – The Great Depression",
    type: "mc",
    q: "Hoover's Smoot-Hawley Tariff of 1930 resulted in:",
    options: ["A surge in American exports that temporarily stabilised the economy", "A collapse in international trade from $36 billion to $12 billion due to retaliation", "New revenue that allowed Hoover to fund emergency relief", "Reduced domestic prices that helped struggling American consumers"],
    answer: 1,
    explain: "Other nations retaliated with their own tariffs, collapsing global trade and deepening the Depression worldwide."
  },
  {
    chapter: "23 – The Great Depression",
    type: "mc",
    q: "The Bonus Army of 1932 consisted of:",
    options: ["Wall Street executives demanding government bailouts", "Over 15,000 WWI veterans marching on Washington to demand early pension payment", "Federal employees protesting against Hoover's wage cuts", "Unemployed workers seeking government jobs through a public works programme"],
    answer: 1,
    explain: "Hoover's decision to use MacArthur's troops to violently rout the veterans — killing two and a baby — destroyed his remaining public credibility."
  },
  {
    chapter: "23 – The Great Depression",
    type: "mc",
    q: "The Social Security Act was deliberately financed through payroll contributions rather than general revenue in order to:",
    options: ["Ensure fiscal sustainability by linking benefits to contributions", "Avoid the stigma of charity and make recipients feel entitled to their benefits", "Exclude Black domestic and farm workers from the programme", "Satisfy Republican demands that the programme pay for itself"],
    answer: 1,
    explain: "Roosevelt insisted on payroll funding precisely so recipients would feel they had 'paid in' and the programme could never be attacked as charity — a calculated political choice."
  },
  {
    chapter: "23 – The Great Depression",
    type: "mc",
    q: "Which New Deal programme gave workers the federal legal right to organise unions and bargain collectively?",
    options: ["The Agricultural Adjustment Act (AAA)", "The Civilian Conservation Corps (CCC)", "The National Labor Relations Act (Wagner Act)", "The Tennessee Valley Authority (TVA)"],
    answer: 2,
    explain: "The 1935 Wagner Act was the legal foundation for the postwar labour movement, producing the CIO's landmark 1937 sit-down strike at General Motors."
  },
  {
    chapter: "23 – The Great Depression",
    type: "mc",
    q: "How did the New Deal treat Black Americans?",
    options: ["It treated Black Americans equally to white Americans in all programmes", "It was racially neutral but had disproportionate effects by region", "It actively excluded and harmed Black Americans through programme design and racial compromises", "It provided targeted programmes specifically to address Black poverty"],
    answer: 2,
    explain: "Social Security excluded domestic and farm workers (mostly Black), the AAA displaced Black sharecroppers, NRA codes perpetuated wage inequality, and Roosevelt refused to support anti-lynching legislation."
  },
  {
    chapter: "23 – The Great Depression",
    type: "mc",
    q: "Huey Long's Share Our Wealth programme proposed:",
    options: ["Federal work relief for all unemployed Americans", "Confiscation of extreme wealth and guaranteed minimum incomes for all", "Nationalisation of the banking system", "A flat income tax that would replace progressive taxation"],
    answer: 1,
    explain: "Long's radical populism threatened Roosevelt from the left and pressured him toward the bolder Second New Deal legislation of 1935."
  },
  {
    chapter: "23 – The Great Depression",
    type: "id",
    q: "What did the Dust Bowl reveal about 1920s agricultural practices, and how did it affect migration?",
    answer: "The Dust Bowl (1932–1936) exposed decades of agricultural mismanagement — Plains farmers had ploughed up natural ground cover, leaving exposed topsoil to turn to dust in drought conditions. It destroyed farms across Texas to the Dakotas, driving hundreds of thousands of 'Okies' westward to California. Oklahoma alone lost 440,000 people (18.4% of its population).",
  },

  // === CHAPTER 24 — WORLD WAR II ===
  {
    chapter: "24 – World War II",
    type: "mc",
    q: "Executive Order 9066, signed in February 1942, authorised:",
    options: ["The internment of German-Americans suspected of Nazi sympathies", "The forced relocation of over 110,000 Japanese and Japanese-descended Americans to internment camps", "Military conscription of all men aged 18–35", "The creation of the Women's Army Auxiliary Corps"],
    answer: 1,
    explain: "About 70,000 of those interned were American citizens. The 1982 Commission concluded the programme was driven by 'race prejudice, war hysteria, and a failure of political leadership.'"
  },
  {
    chapter: "24 – World War II",
    type: "mc",
    q: "Operation Overlord (D-Day) was significant because:",
    options: ["It was the first time the US used atomic weapons", "It opened a second front in Western Europe, sealing Germany's fate between two advancing armies", "It ended the war in the Pacific theatre", "It was the largest naval battle in American history"],
    answer: 1,
    explain: "The June 6, 1944 Normandy landings, the largest amphibious assault in history, combined with the Soviet advance from the east to make Germany's defeat inevitable."
  },
  {
    chapter: "24 – World War II",
    type: "mc",
    q: "The G.I. Bill's benefits were distributed unequally primarily because:",
    options: ["Many veterans chose not to claim their benefits", "Black veterans were systematically denied access to mortgages and education through redlining and discrimination", "The bill excluded veterans who served in noncombat roles", "Southern Democrats blocked the bill's implementation entirely"],
    answer: 1,
    explain: "The FHA and VA used redlining to deny Black veterans the same mortgage access as white veterans, widening the racial wealth gap at precisely the moment white families were building generational wealth."
  },
  {
    chapter: "24 – World War II",
    type: "mc",
    q: "The Bracero Program (1942–1964) contradicted America's wartime democratic ideals by:",
    options: ["Drafting Mexican nationals into the US military without their consent", "Relying on exploitative migrant agricultural labour while fighting fascism abroad", "Deporting Mexican immigrants who had legally settled in the US", "Refusing to allow Mexican Americans to serve in combat units"],
    answer: 1,
    explain: "The US contracted approximately five million Mexican nationals under conditions many described as exploitative and racially abusive, revealing a sharp contradiction between wartime rhetoric and domestic practice."
  },
  {
    chapter: "24 – World War II",
    type: "mc",
    q: "The Manhattan Project's atomic bombings of Hiroshima and Nagasaki killed:",
    options: ["Approximately 10,000 people", "Over 180,000 people", "Approximately 50,000 people", "Over 500,000 people"],
    answer: 1,
    explain: "The two bombs killed over 180,000 civilians and prompted Japan's surrender, ending WWII but inaugurating the nuclear age and the arms race."
  },
  {
    chapter: "24 – World War II",
    type: "mc",
    q: "What was the 'Double V' campaign, and who ran it?",
    options: ["A Republican campaign for both economic and military victory", "The Pittsburgh Courier's campaign for victory abroad AND victory against racism at home for Black Americans", "A women's movement fighting for both workplace and political equality", "A veterans' organisation demanding both military honours and bonus payments"],
    answer: 1,
    explain: "The Pittsburgh Courier captured the contradiction facing Black Americans: asked to fight for democracy abroad while being denied it at home. The NAACP's membership grew tenfold during the war."
  },
  {
    chapter: "24 – World War II",
    type: "id",
    q: "How did World War II end the Great Depression, and what does this reveal about New Deal economics?",
    answer: "Wartime federal spending — which over four years doubled all prior federal spending in US history combined — annihilated unemployment and ended the Depression. This reveals that the New Deal, while transformative, was insufficient at the scale needed; only massive government spending (Keynesian stimulus) ultimately worked. The Great Depression did not end because markets self-corrected.",
  },

  // === CHAPTER 25 — THE COLD WAR ===
  {
    chapter: "25 – The Cold War",
    type: "mc",
    q: "George Kennan's 'Long Telegram' argued that the Soviet Union:",
    options: ["Could be trusted as a postwar partner if handled diplomatically", "Was inherently expansionist and could not be trusted as a partner — requiring a policy of containment", "Would collapse internally within a decade if isolated economically", "Posed primarily an economic rather than military threat to Western Europe"],
    answer: 1,
    explain: "Kennan's 1946 telegram laid the intellectual foundation for the US containment strategy that defined Cold War foreign policy for decades."
  },
  {
    chapter: "25 – The Cold War",
    type: "mc",
    q: "The Truman Doctrine declared that the United States would:",
    options: ["Only intervene militarily if directly attacked by a foreign power", "Provide political, military, and economic aid to any nation threatened by communist subversion", "Negotiate directly with the Soviet Union to divide the world into recognised spheres of influence", "Withdraw from European affairs and let Western Europe defend itself"],
    answer: 1,
    explain: "Announced in 1947 with $400 million for Greece and Turkey, the Truman Doctrine committed the US to open-ended global anticommunism."
  },
  {
    chapter: "25 – The Cold War",
    type: "mc",
    q: "The Marshall Plan (1948–1952) invested approximately how much in Western Europe?",
    options: ["$1 billion", "$5 billion", "$13 billion", "$50 billion"],
    answer: 2,
    explain: "$13 billion rebuilt Western European economies, preventing the poverty and instability that communist parties were exploiting. It was enormously successful in stabilising democracies."
  },
  {
    chapter: "25 – The Cold War",
    type: "mc",
    q: "Senator Joseph McCarthy gained national prominence in 1950 by:",
    options: ["Exposing actual Soviet spies in the State Department through careful investigation", "Falsely claiming to possess lists of Communist infiltrators in the US government", "Passing legislation that created the FBI's domestic surveillance programme", "Co-authoring NSC-68, which called for tripling US defence spending"],
    answer: 1,
    explain: "McCarthy never substantiated his claims but launched years of anticommunist hysteria before being formally censured by the Senate in 1954."
  },
  {
    chapter: "25 – The Cold War",
    type: "mc",
    q: "The military-industrial complex, as Eisenhower warned in 1961, referred to:",
    options: ["The Soviet Union's integration of military and civilian industrial production", "The alliance between defence contractors, the military, and Congress that wielded dangerous influence over American policy", "The nuclear weapons programme that had grown beyond presidential control", "The NATO alliance structure that required the US to fund European defence"],
    answer: 1,
    explain: "Eisenhower's farewell warning about the military-industrial complex was prescient — defence spending never returned to prewar levels after WWII."
  },
  {
    chapter: "25 – The Cold War",
    type: "mc",
    q: "The Korean War (1950–1953) ended in:",
    options: ["A decisive American victory and the reunification of Korea under a democratic government", "A Chinese military victory that expelled American forces from the peninsula", "A stalemate and armistice along the original 38th parallel division", "A North Korean surrender that preserved the existing border"],
    answer: 2,
    explain: "After three years and enormous casualties on all sides, the Korean War ended roughly where it began — a sobering lesson in the limits of military force in the Cold War era."
  },
  {
    chapter: "25 – The Cold War",
    type: "id",
    q: "What was NSC-68 and why was it significant?",
    answer: "NSC-68 was a classified 1950 national security document that framed the Soviet Union as a fanatical, existential threat and called for more than a threefold increase in US defence spending. It shaped American Cold War strategy by militarising the containment policy and institutionalising high defence spending as permanent national policy.",
  },

  // === CHAPTER 26 — THE AFFLUENT SOCIETY ===
  {
    chapter: "26 – The Affluent Society",
    type: "mc",
    q: "Redlining systematically harmed Black Americans by:",
    options: ["Prohibiting Black Americans from voting in federal housing elections", "Colour-coding minority neighbourhoods as 'high risk,' denying them loans and investment", "Excluding Black veterans from applying for GI Bill benefits by law", "Requiring that Black Americans pay higher mortgage rates than white borrowers"],
    answer: 1,
    explain: "HOLC, FHA, and private lenders used Residential Security Maps to systematically deny mortgages and investment to minority communities, structurally widening the racial wealth gap."
  },
  {
    chapter: "26 – The Affluent Society",
    type: "mc",
    q: "Brown v. Board of Education (1954) overturned which earlier Supreme Court precedent?",
    options: ["Dred Scott v. Sandford (1857)", "Marbury v. Madison (1803)", "Plessy v. Ferguson (1896)", "McCulloch v. Maryland (1819)"],
    answer: 2,
    explain: "The unanimous 1954 ruling declared racially segregated schools inherently unequal under the 14th Amendment, overturning Plessy's 'separate but equal' doctrine."
  },
  {
    chapter: "26 – The Affluent Society",
    type: "mc",
    q: "Emmett Till's open-casket funeral was significant because:",
    options: ["It was the first civil rights event broadcast nationally on television", "His mother's decision forced the nation to confront racial terror in a way that galvanised a generation of activists", "It prompted President Eisenhower to introduce civil rights legislation", "It directly inspired Rosa Parks' specific act of refusing to give up her bus seat"],
    answer: 1,
    explain: "Till's mother made a deliberate choice to display her son's disfigured body. The murder and acquittal transformed personal grief into political fury across a generation."
  },
  {
    chapter: "26 – The Affluent Society",
    type: "mc",
    q: "The Montgomery Bus Boycott lasted approximately how long and achieved what outcome?",
    options: ["Three months, leading to a federal desegregation law", "One year, ending with a Supreme Court-ordered integration of Montgomery's buses", "Two weeks, ending when police arrested boycott leaders", "Six months, ending when the city voluntarily integrated its buses"],
    answer: 1,
    explain: "The year-long boycott (Dec 1955 – Dec 1956) succeeded through the Black community's sustained economic pressure and ended with a Supreme Court ruling ordering bus integration."
  },
  {
    chapter: "26 – The Affluent Society",
    type: "mc",
    q: "The 'reproductive consensus' of the postwar period refers to:",
    options: ["Congressional agreement to fund Planned Parenthood nationally", "The cultural norm celebrating large families, younger marriage, and intensive motherhood", "A bipartisan agreement on the legality of contraception", "The medical establishment's consensus that childbirth should be hospitalised"],
    answer: 1,
    explain: "This postwar cultural pressure toward large families, younger marriage, and devoted motherhood placed enormous constraints on women — constraints that Betty Friedan would later name."
  },
  {
    chapter: "26 – The Affluent Society",
    type: "id",
    q: "What was Levittown, and what does it reveal about the 'affluent society'?",
    answer: "Levittown was William Levitt's mass-produced suburban community on Long Island (1946), built using assembly-line construction to provide affordable housing for white veterans. It became the template for postwar suburban development — but explicitly barred Black buyers. It reveals that the affluent society's prosperity was structurally constructed along racial lines, with federal housing programmes actively widening the racial wealth gap.",
  },

  // === CHAPTER 27 — THE SIXTIES ===
  {
    chapter: "27 – The Sixties",
    type: "mc",
    q: "The Cuban Missile Crisis was resolved when:",
    options: ["The US launched airstrikes that destroyed the Soviet missile sites before completion", "Kennedy ordered a naval invasion of Cuba to remove the missiles by force", "The Soviets agreed to remove missiles from Cuba; the US pledged not to invade Cuba and secretly removed missiles from Turkey", "Khrushchev backed down unconditionally under threat of US military action"],
    answer: 2,
    explain: "Kennedy rejected military recommendations for airstrikes and chose a naval blockade plus back-channel diplomacy, resolving the crisis without war — his finest moment as president."
  },
  {
    chapter: "27 – The Sixties",
    type: "mc",
    q: "The Birmingham Campaign of spring 1963 was a strategic masterpiece because:",
    options: ["It resulted in a federal injunction against Bull Connor personally", "It deliberately provoked Bull Connor's violent response, knowing national TV coverage would force Kennedy to act on civil rights", "It was the first civil rights campaign to use legal challenges rather than direct action", "It produced the largest single-day demonstration in American history"],
    answer: 1,
    explain: "King and the SCLC chose Birmingham precisely because Connor could be provoked. Images of fire hoses and attack dogs against peaceful demonstrators shocked the nation and forced Kennedy's hand."
  },
  {
    chapter: "27 – The Sixties",
    type: "mc",
    q: "The Civil Rights Act of 1964 prohibited discrimination based on:",
    options: ["Race only, to keep the coalition together", "Race and gender", "Race, ethnicity, gender, national origin, and religion", "Race, ethnicity, and national origin, but not gender"],
    answer: 2,
    explain: "Title VII of the Civil Rights Act prohibited employment discrimination on all these bases — gender was included partly through the efforts of Black feminist lawyer Pauli Murray."
  },
  {
    chapter: "27 – The Sixties",
    type: "mc",
    q: "The Gulf of Tonkin Resolution (1964) was significant because:",
    options: ["It formally declared war on North Vietnam with a two-thirds Senate majority", "It gave Johnson broad congressional authorisation to escalate US military involvement in Vietnam", "It authorised the first deployment of US combat troops to South Vietnam", "It established the draft for the Vietnam War"],
    answer: 1,
    explain: "The resolution, passed after murky reports of North Vietnamese attacks on US ships, gave Johnson the blank cheque he used to dramatically escalate the war."
  },
  {
    chapter: "27 – The Sixties",
    type: "mc",
    q: "Malcolm X's relationship to Martin Luther King Jr.'s movement was best characterised as:",
    options: ["An ally who used different tactics toward the same integrationist goal", "A rival who offered a fundamentally different vision: Black self-determination and armed self-defence 'by any means necessary'", "A complement who focused on northern urban issues while King focused on the South", "A critic from within the civil rights movement who pushed King to be more confrontational"],
    answer: 1,
    explain: "Malcolm X rejected integration as a goal, arguing that nonviolence in the face of white violence was suicidal. He represented a genuine ideological alternative, not just a tactical difference."
  },
  {
    chapter: "27 – The Sixties",
    type: "mc",
    q: "Betty Friedan's The Feminine Mystique (1963) named:",
    options: ["The legal barriers that prevented women from voting in local elections", "The widespread dissatisfaction of white middle-class women who were told homemaking was their complete fulfilment", "The sexual harassment that women faced in the workplace", "The pay gap between men and women in industrial employment"],
    answer: 1,
    explain: "Friedan called it 'the problem that has no name' — framing women's dissatisfaction as a social problem produced by culture, not a personal failing. It became the foundational text of second-wave feminism."
  },
  {
    chapter: "27 – The Sixties",
    type: "id",
    q: "What was the Great Society, and what were its most important programmes?",
    answer: "The Great Society was LBJ's sweeping 1964 domestic reform agenda that produced Medicare and Medicaid (healthcare for elderly and poor), the Elementary and Secondary Education Act, the Immigration and Nationality Act of 1965 (abolishing racial quotas), the Civil Rights Act of 1964, the Voting Rights Act of 1965, and the National Endowments for the Arts and Humanities. It represented the high-water mark of New Deal liberalism.",
  },

  // === CHAPTER 28 — THE UNRAVELING ===
  {
    chapter: "28 – The Unraveling",
    type: "mc",
    q: "The Tet Offensive (1968) was significant primarily because:",
    options: ["It was a decisive military victory for North Vietnam that captured Saigon", "Despite US forces repelling the attack, it destroyed the credibility of official claims that the war was being won", "It prompted Congress to cut off funding for the war", "It caused 50,000 American deaths in a single offensive"],
    answer: 1,
    explain: "The coordinated communist attacks on over 100 American and South Vietnamese targets exposed the 'credibility gap' — the distance between government optimism and the reality Americans could see."
  },
  {
    chapter: "28 – The Unraveling",
    type: "mc",
    q: "Watergate led directly to:",
    options: ["Nixon's impeachment and removal from office", "Nixon becoming the only American president to resign from office", "Nixon's criminal conviction for obstruction of justice", "Nixon's acquittal after a Senate trial"],
    answer: 1,
    explain: "Facing certain impeachment after the White House tapes confirmed his involvement in the cover-up, Nixon resigned in August 1974 — the only presidential resignation in American history."
  },
  {
    chapter: "28 – The Unraveling",
    type: "mc",
    q: "Nixon's foreign policy of Détente produced which major achievement?",
    options: ["The Camp David Accords, establishing peace between Israel and Egypt", "The SALT I treaty and a historic visit to China, exploiting the Sino-Soviet split", "The withdrawal of all US forces from Vietnam by 1970", "The Helsinki Accords, formally ending WWII in Europe"],
    answer: 1,
    explain: "Nixon and Kissinger's Détente strategy produced the 1972 China visit, SALT I arms control treaty, and the ABM Treaty, managing Cold War tensions through direct diplomacy."
  },
  {
    chapter: "28 – The Unraveling",
    type: "mc",
    q: "The Stonewall Inn uprising of June 1969 is significant because:",
    options: ["It was the first time a federal court recognised gay rights", "It catalysed a national gay liberation movement, replacing quiet assimilation with demands for 'Gay Power'", "It resulted in the decriminalisation of homosexuality across the United States", "It was the founding moment of the Democratic Party's alliance with LGBTQ+ voters"],
    answer: 1,
    explain: "Patrons of the Greenwich Village bar fighting back against a police raid for three nights immediately catalysed the Gay Liberation Front and transformed gay politics from assimilation to open assertion."
  },
  {
    chapter: "28 – The Unraveling",
    type: "mc",
    q: "Phyllis Schlafly's STOP ERA campaign argued that the Equal Rights Amendment was dangerous because:",
    options: ["It would require women to serve in military combat roles", "It threatened legal protections and social value that society extended to homemakers and mothers", "It would federalise family law, removing it from state control", "It was unconstitutional under the existing 14th Amendment"],
    answer: 1,
    explain: "Schlafly mobilised evangelical Christians and traditionalist women by framing homemaking as a valued role deserving legal protection — not a limitation to escape. The ERA expired unratified in 1982."
  },
  {
    chapter: "28 – The Unraveling",
    type: "mc",
    q: "The urban crisis of the 1970s was primarily caused by:",
    options: ["Federal housing policy that forced poor residents into city centres", "Deindustrialisation, racial discrimination, and the flight of industry and capital from northern cities", "The collapse of public transit systems in major metropolitan areas", "White urban residents voting to defund city services"],
    answer: 1,
    explain: "The gutting of cities like Detroit resulted from factory closures, capital flight to the Sun Belt, and structural racial discrimination — leaving concentrated, inescapable poverty that fell hardest on African Americans."
  },
  {
    chapter: "28 – The Unraveling",
    type: "id",
    q: "What were the assassinations of 1968, and why did they matter politically?",
    answer: "Martin Luther King Jr. was murdered in Memphis in April 1968, triggering riots in over 100 cities. Robert Kennedy was assassinated in Los Angeles in June 1968 moments after winning the California primary. These murders eliminated the two most powerful voices of progressive American leadership, plunged the country into grief and disillusionment, and contributed directly to Nixon's election on a 'law and order' platform appealing to white voters alarmed by the chaos.",
  },

  // === CHAPTER 29 — THE TRIUMPH OF THE RIGHT ===
  {
    chapter: "29 – Triumph of the Right",
    type: "mc",
    q: "The New Right coalition that brought Reagan to power in 1980 united which groups?",
    options: ["White moderates, suburban professionals, and fiscal conservatives", "White southerners, evangelical Christians, disaffected blue-collar workers, business leaders, and Cold War hawks", "Neoconservatives, libertarians, and traditional country-club Republicans", "Religious conservatives and small-business owners in the South and Midwest"],
    answer: 1,
    explain: "The New Right was a broad coalition united against liberalism and the New Deal order — its diverse constituencies each brought different grievances that Reagan welded together."
  },
  {
    chapter: "29 – Triumph of the Right",
    type: "mc",
    q: "Jerry Falwell's Moral Majority (1979) was founded in response to:",
    options: ["The Soviet invasion of Afghanistan and Carter's weak foreign policy response", "The IRS's attempt to revoke tax-exempt status from racially segregated private Christian schools", "The passage of the Equal Rights Amendment through Congress in 1972", "The Supreme Court's ruling in Brown v. Board of Education"],
    answer: 1,
    explain: "According to activist Richard Viguerie, the 1978 IRS decision was the 'spark' that drew the religious right into direct political organisation — more than any single social issue."
  },
  {
    chapter: "29 – Triumph of the Right",
    type: "mc",
    q: "Reaganomics was based on which economic theory?",
    options: ["Keynesian demand stimulus — government spending to stimulate consumer demand", "Monetarism — controlling inflation by restricting the money supply", "Supply-side economics — cutting taxes on corporations and the wealthy to stimulate investment that would 'trickle down'", "Mercantilism — using tariffs to protect American industry and build trade surpluses"],
    answer: 2,
    explain: "Supply-side ('trickle-down') economics held that tax cuts for the wealthy would generate investment and growth that would ultimately benefit all Americans. In practice, it produced deficits and widened inequality."
  },
  {
    chapter: "29 – Triumph of the Right",
    type: "mc",
    q: "The Iran-Contra scandal involved:",
    options: ["Reagan's secret negotiations to free American hostages by paying Iran directly", "NSC officials secretly selling missiles to Iran and illegally funnelling proceeds to Nicaraguan contras in violation of the Boland Amendment", "Reagan's authorisation of a covert CIA invasion of Nicaragua", "The secret transfer of nuclear technology to Iran in exchange for oil price concessions"],
    answer: 1,
    explain: "Oliver North and Robert McFarlane orchestrated the scheme. Reagan was not impeached because investigators could not prove his direct knowledge — but the scandal badly damaged his presidency."
  },
  {
    chapter: "29 – Triumph of the Right",
    type: "mc",
    q: "Reagan's 1980 electoral victory was won with what Electoral College margin?",
    options: ["A narrow majority of 270 to 268", "A comfortable majority of 350 to 188", "A landslide of 489 to 49", "A majority of 400 to 138"],
    answer: 2,
    explain: "Reagan won 489–49, carrying 49 states. The combination of economic crisis, the Iran hostage situation, and the mobilised religious right produced one of the most decisive victories in modern American history."
  },
  {
    chapter: "29 – Triumph of the Right",
    type: "mc",
    q: "The AIDS crisis in the 1980s was characterised by:",
    options: ["Rapid federal government response that contained the epidemic within three years", "Reagan administration indifference for years, leaving gay Americans to organise their own response through groups like the Gay Men's Health Crisis", "A bipartisan congressional effort to fund medical research immediately", "Media silence that kept the crisis invisible until it spread to the heterosexual population"],
    answer: 1,
    explain: "The Reagan administration's prolonged indifference — Reagan did not publicly address AIDS until 1987 — left the gay community to build its own institutional response under devastating conditions."
  },
  {
    chapter: "29 – Triumph of the Right",
    type: "mc",
    q: "Reagan's nuclear arms policy ultimately produced which landmark agreement?",
    options: ["The SALT II Treaty, ratified by the Senate in 1986", "The START Treaty, eliminating all intermediate-range nuclear missiles", "The Intermediate Nuclear Forces Treaty with Gorbachev, committing both sides to significant nuclear reductions", "The Non-Proliferation Treaty, preventing nuclear spread to new nations"],
    answer: 2,
    explain: "Despite the provocative Pershing II deployment and SDI programme, Reagan ultimately achieved the 1987 INF Treaty with Gorbachev — the first agreement to actually reduce (not just cap) nuclear arsenals."
  },
  {
    chapter: "29 – Triumph of the Right",
    type: "id",
    q: "What were the origins of the New Right, and how did Reagan shift American political discourse?",
    answer: "The New Right emerged from: racial backlash against civil rights legislation (white southerners moving Republican), economic anxieties over stagflation, evangelical mobilisation around abortion and school prayer, and business funding of think tanks like the Heritage Foundation. Reagan reoriented political discourse by declaring 'government is the problem, not the solution,' making scepticism of federal power the default of mainstream conservatism. Even the Democratic Party moved rightward in response.",
  },

  // === CROSS-CHAPTER ESSAY THEMES ===
  {
    chapter: "Essay Themes",
    type: "essay",
    q: "The essay question 'Does US history 1914–1960 justify Henry Luce's American Century?' requires you to argue both sides. What are the strongest arguments FOR and AGAINST?",
    answer: "FOR: The US rose from regional power to global superpower, from Pearl Harbor to atomic monopoly; American industrial output doubled all prior federal spending in four years; the US rebuilt Western Europe through the Marshall Plan; American popular culture (Hollywood, jazz, radio) dominated globally.\n\nAGAINST: The National Origins Act (1924) institutionalised racial exclusion; the KKK had 4–5 million members; Black Americans faced 50% unemployment during the Depression; the New Deal excluded domestic and farm workers; Japanese internment; the US turned away Jewish refugees; the 'American Century' was built from the vantage point of white, wealthy, male publishers — and erased the experience of most Americans.",
  },
  {
    chapter: "Essay Themes",
    type: "essay",
    q: "Faulkner wrote 'The past is never dead. It's not even past.' How does this apply to US history from 1955 to the present?",
    answer: "The racial wealth gap = product of redlining. American political polarisation = product of civil rights backlash and Southern realignment. Battles over abortion = continuation of culture wars Schlafly and Falwell organised in the 1970s, institutionalised by Reagan, culminating in the 2022 reversal of Roe. Healthcare system shape = what the Great Society built vs what the New Right spent 40 years trying to undo. US demographics = direct product of the 1965 Immigration Act. Federal judiciary = product of Reagan's appointments. The last 60 years constitute unfinished arguments about who belongs in America.",
  },
  {
    chapter: "Essay Themes",
    type: "essay",
    q: "How did the civil rights movement evolve between 1960 and 1968? Identify the key turning points.",
    answer: "1960: Greensboro sit-ins → SNCC founded. 1961: Freedom Rides challenge interstate segregation. 1963: Birmingham Campaign forces Kennedy's hand → March on Washington. 1964–65: Civil Rights Act + Voting Rights Act dismantle legal Jim Crow. BUT: Watts riots (5 days after VRA) reveal legislative equality cannot address structural inequality. 1966: Stokely Carmichael introduces 'Black Power' at Meredith March — SNCC expels white members. 1966: Black Panther Party founded in Oakland — armed self-defence + community programmes. 1968: King assassinated. Movement fractured between integration, Black Power, and economic justice frameworks.",
  },
];

const CHAPTERS = ["All chapters", ...Array.from(new Set(ALL_QUESTIONS.map(q => q.chapter)))];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function AHDQuiz() {
  const [chapter, setChapter] = useState("All chapters");
  const [mode, setMode] = useState("mc"); // mc | id | essay | mixed
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);
  const [wrongOnly, setWrongOnly] = useState([]);
  const [wrongAnswers, setWrongAnswers] = useState([]);

  function buildQuiz() {
    let pool = ALL_QUESTIONS;
    if (chapter !== "All chapters") pool = pool.filter(q => q.chapter === chapter);
    if (mode === "mc") pool = pool.filter(q => q.type === "mc");
    else if (mode === "id") pool = pool.filter(q => q.type === "id");
    else if (mode === "essay") pool = pool.filter(q => q.type === "essay");
    // mixed = all types
    const shuffled = shuffle(pool);
    setQuestions(shuffled);
    setCurrent(0);
    setSelected(null);
    setRevealed(false);
    setScore({ correct: 0, total: 0 });
    setStarted(true);
    setFinished(false);
    setWrongAnswers([]);
  }

  function handleOption(idx) {
    if (revealed) return;
    setSelected(idx);
  }

  function handleReveal() {
    setRevealed(true);
    const q = questions[current];
    if (q.type === "mc") {
      const isCorrect = selected === q.answer;
      setScore(s => ({ correct: s.correct + (isCorrect ? 1 : 0), total: s.total + 1 }));
      if (!isCorrect) setWrongAnswers(prev => [...prev, current]);
    } else {
      setScore(s => ({ ...s, total: s.total + 1 }));
    }
  }

  function handleMarkCorrect(isCorrect) {
    setScore(s => ({ correct: s.correct + (isCorrect ? 1 : 0), total: s.total }));
    if (!isCorrect) setWrongAnswers(prev => [...prev, current]);
    goNext();
  }

  function goNext() {
    setSelected(null);
    setRevealed(false);
    if (current + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrent(c => c + 1);
    }
  }

  function handleNextMC() {
    goNext();
  }

  function reviewWrong() {
    const wrongs = wrongAnswers.map(i => questions[i]);
    setQuestions(shuffle(wrongs));
    setCurrent(0);
    setSelected(null);
    setRevealed(false);
    setScore({ correct: 0, total: 0 });
    setFinished(false);
    setWrongAnswers([]);
    setReviewMode(true);
  }

  const q = questions[current];
  const pct = questions.length ? Math.round((current / questions.length) * 100) : 0;

  const colors = {
    bg: "#0f1117",
    card: "#1a1d2e",
    border: "#2a2d3e",
    accent: "#c9a84c",
    accentDim: "#8a6f2e",
    correct: "#2d6a4f",
    correctBg: "#1a3d2b",
    wrong: "#9b2335",
    wrongBg: "#3d1a1f",
    neutral: "#3a3d52",
    text: "#e8e0d0",
    textDim: "#8a8a9a",
    textMuted: "#5a5a6a",
  };

  const styles = {
    container: {
      minHeight: "100vh",
      background: colors.bg,
      color: colors.text,
      fontFamily: "'Georgia', 'Times New Roman', serif",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "20px 16px",
    },
    header: {
      textAlign: "center",
      marginBottom: "32px",
      maxWidth: "700px",
      width: "100%",
    },
    title: {
      fontSize: "clamp(22px, 4vw, 32px)",
      fontWeight: "700",
      color: colors.accent,
      letterSpacing: "0.04em",
      marginBottom: "4px",
    },
    subtitle: {
      fontSize: "13px",
      color: colors.textDim,
      fontFamily: "'Arial', sans-serif",
      letterSpacing: "0.12em",
      textTransform: "uppercase",
    },
    card: {
      background: colors.card,
      border: `1px solid ${colors.border}`,
      borderRadius: "12px",
      padding: "28px 28px",
      maxWidth: "700px",
      width: "100%",
      marginBottom: "20px",
    },
    setupGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "16px",
      marginBottom: "24px",
    },
    label: {
      display: "block",
      fontSize: "11px",
      color: colors.textDim,
      fontFamily: "'Arial', sans-serif",
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      marginBottom: "6px",
    },
    select: {
      width: "100%",
      background: "#252838",
      border: `1px solid ${colors.border}`,
      borderRadius: "6px",
      color: colors.text,
      padding: "10px 12px",
      fontSize: "14px",
      fontFamily: "'Georgia', serif",
      cursor: "pointer",
      outline: "none",
    },
    btn: {
      background: colors.accent,
      color: "#1a1000",
      border: "none",
      borderRadius: "8px",
      padding: "13px 32px",
      fontSize: "15px",
      fontWeight: "700",
      fontFamily: "'Georgia', serif",
      cursor: "pointer",
      letterSpacing: "0.02em",
      transition: "opacity 0.15s",
      width: "100%",
    },
    btnSecondary: {
      background: "transparent",
      color: colors.accent,
      border: `1px solid ${colors.accentDim}`,
      borderRadius: "8px",
      padding: "11px 24px",
      fontSize: "14px",
      fontFamily: "'Georgia', serif",
      cursor: "pointer",
      letterSpacing: "0.02em",
    },
    progressBar: {
      background: colors.border,
      borderRadius: "4px",
      height: "4px",
      marginBottom: "24px",
      overflow: "hidden",
    },
    progressFill: {
      background: colors.accent,
      height: "100%",
      borderRadius: "4px",
      transition: "width 0.3s ease",
      width: `${pct}%`,
    },
    chapterTag: {
      display: "inline-block",
      fontSize: "10px",
      fontFamily: "'Arial', sans-serif",
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: colors.accent,
      border: `1px solid ${colors.accentDim}`,
      borderRadius: "4px",
      padding: "3px 8px",
      marginBottom: "14px",
    },
    qText: {
      fontSize: "clamp(15px, 2.5vw, 17px)",
      lineHeight: "1.65",
      marginBottom: "22px",
      color: colors.text,
    },
    option: (idx, q, selected, revealed) => {
      let bg = "#252838";
      let border = colors.neutral;
      let textColor = colors.text;
      if (revealed) {
        if (idx === q.answer) { bg = colors.correctBg; border = colors.correct; textColor = "#7ecba1"; }
        else if (idx === selected && idx !== q.answer) { bg = colors.wrongBg; border = colors.wrong; textColor = "#e07070"; }
      } else if (idx === selected) {
        bg = "#2a2d45"; border = colors.accent;
      }
      return {
        display: "block",
        width: "100%",
        textAlign: "left",
        background: bg,
        border: `1px solid ${border}`,
        borderRadius: "8px",
        color: textColor,
        padding: "12px 16px",
        fontSize: "14px",
        fontFamily: "'Georgia', serif",
        lineHeight: "1.5",
        cursor: revealed ? "default" : "pointer",
        marginBottom: "10px",
        transition: "background 0.15s, border-color 0.15s",
      };
    },
    answerBox: {
      background: "#111520",
      border: `1px solid ${colors.border}`,
      borderRadius: "8px",
      padding: "16px 18px",
      fontSize: "14px",
      lineHeight: "1.7",
      color: "#c8d8b0",
      marginTop: "16px",
      whiteSpace: "pre-wrap",
    },
    explainBox: {
      marginTop: "12px",
      fontSize: "13px",
      color: colors.textDim,
      fontFamily: "'Arial', sans-serif",
      lineHeight: "1.6",
      fontStyle: "italic",
    },
    scoreBox: {
      textAlign: "center",
      padding: "8px 0 16px",
    },
    bigScore: {
      fontSize: "clamp(40px, 8vw, 64px)",
      fontWeight: "700",
      color: colors.accent,
      lineHeight: "1",
    },
    meta: {
      fontSize: "13px",
      color: colors.textDim,
      fontFamily: "'Arial', sans-serif",
      marginTop: "6px",
    },
    selfGrade: {
      display: "flex",
      gap: "12px",
      marginTop: "16px",
    },
    btnCorrect: {
      flex: 1,
      background: colors.correctBg,
      border: `1px solid ${colors.correct}`,
      color: "#7ecba1",
      borderRadius: "8px",
      padding: "12px",
      fontSize: "14px",
      fontFamily: "'Georgia', serif",
      cursor: "pointer",
    },
    btnWrong: {
      flex: 1,
      background: colors.wrongBg,
      border: `1px solid ${colors.wrong}`,
      color: "#e07070",
      borderRadius: "8px",
      padding: "12px",
      fontSize: "14px",
      fontFamily: "'Georgia', serif",
      cursor: "pointer",
    },
  };

  // Landing screen
  if (!started) {
    return (
      <div style={styles.container}>
        <div style={styles.header}>
          <div style={styles.title}>American History II</div>
          <div style={styles.subtitle}>Exam Preparation Quiz · Chapters 22–29</div>
        </div>
        <div style={styles.card}>
          <div style={styles.setupGrid}>
            <div>
              <label style={styles.label}>Chapter</label>
              <select style={styles.select} value={chapter} onChange={e => setChapter(e.target.value)}>
                {CHAPTERS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={styles.label}>Question type</label>
              <select style={styles.select} value={mode} onChange={e => setMode(e.target.value)}>
                <option value="mixed">All types (mixed)</option>
                <option value="mc">Multiple choice only</option>
                <option value="id">Identifications only</option>
                <option value="essay">Essay themes only</option>
              </select>
            </div>
          </div>
          <button style={styles.btn} onClick={buildQuiz}>Start Quiz</button>
          <div style={{ marginTop: "20px", fontSize: "13px", color: colors.textDim, fontFamily: "Arial, sans-serif", lineHeight: "1.6" }}>
            <strong style={{ color: colors.textDim }}>How to use:</strong> Multiple choice questions are auto-graded. Identifications and essay questions show the model answer — grade yourself honestly.
          </div>
        </div>
      </div>
    );
  }

  // Finished screen
  if (finished) {
    const mcQ = questions.filter(q => q.type === "mc").length;
    const openQ = questions.filter(q => q.type !== "mc").length;
    const pctScore = score.total ? Math.round((score.correct / score.total) * 100) : 0;
    return (
      <div style={styles.container}>
        <div style={styles.header}>
          <div style={styles.title}>Quiz Complete</div>
        </div>
        <div style={styles.card}>
          <div style={styles.scoreBox}>
            <div style={styles.bigScore}>{pctScore}%</div>
            <div style={styles.meta}>{score.correct} / {score.total} correct  ·  {mcQ} MC + {openQ} open questions</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "12px" }}>
            {wrongAnswers.length > 0 && (
              <button style={styles.btn} onClick={reviewWrong}>
                Review {wrongAnswers.length} missed questions
              </button>
            )}
            <button style={{ ...styles.btn, background: "transparent", color: colors.accent, border: `1px solid ${colors.accentDim}` }} onClick={() => { setStarted(false); setFinished(false); setReviewMode(false); }}>
              New Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!q) return null;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.title}>American History II</div>
        <div style={styles.subtitle}>{reviewMode ? "Review: Missed Questions" : `Question ${current + 1} of ${questions.length}`}</div>
      </div>

      <div style={{ maxWidth: "700px", width: "100%" }}>
        <div style={styles.progressBar}><div style={styles.progressFill} /></div>
      </div>

      <div style={styles.card}>
        <span style={styles.chapterTag}>{q.chapter}</span>
        {q.type !== "mc" && (
          <div style={{ ...styles.chapterTag, marginLeft: "8px", color: colors.textDim, borderColor: colors.textMuted }}>
            {q.type === "id" ? "Identification" : "Essay"}
          </div>
        )}
        <div style={styles.qText}>{q.q}</div>

        {q.type === "mc" && (
          <>
            {q.options.map((opt, idx) => (
              <button
                key={idx}
                style={styles.option(idx, q, selected, revealed)}
                onClick={() => handleOption(idx)}
                disabled={revealed}
              >
                <span style={{ color: colors.textDim, marginRight: "8px", fontFamily: "Arial, sans-serif", fontSize: "12px" }}>
                  {String.fromCharCode(65 + idx)}.
                </span>
                {opt}
              </button>
            ))}
            {!revealed ? (
              <button
                style={{ ...styles.btn, opacity: selected === null ? 0.4 : 1 }}
                disabled={selected === null}
                onClick={handleReveal}
              >
                Check Answer
              </button>
            ) : (
              <>
                {q.explain && <div style={styles.explainBox}>{q.explain}</div>}
                <button style={{ ...styles.btn, marginTop: "16px" }} onClick={handleNextMC}>
                  {current + 1 < questions.length ? "Next Question →" : "See Results"}
                </button>
              </>
            )}
          </>
        )}

        {(q.type === "id" || q.type === "essay") && (
          <>
            {!revealed ? (
              <button style={styles.btn} onClick={() => { setRevealed(true); }}>
                Show Model Answer
              </button>
            ) : (
              <>
                <div style={styles.answerBox}>{q.answer}</div>
                <div style={{ fontSize: "13px", color: colors.textDim, fontFamily: "Arial, sans-serif", marginTop: "16px", marginBottom: "8px" }}>
                  How did you do?
                </div>
                <div style={styles.selfGrade}>
                  <button style={styles.btnCorrect} onClick={() => handleMarkCorrect(true)}>✓ Got it</button>
                  <button style={styles.btnWrong} onClick={() => handleMarkCorrect(false)}>✗ Missed it</button>
                </div>
              </>
            )}
          </>
        )}
      </div>

      <div style={{ maxWidth: "700px", width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "12px", fontFamily: "Arial, sans-serif", color: colors.textMuted }}>
          Score: {score.correct}/{score.total}
        </span>
        <button
          style={{ background: "transparent", border: "none", color: colors.textMuted, fontSize: "12px", fontFamily: "Arial, sans-serif", cursor: "pointer" }}
          onClick={() => { setStarted(false); setFinished(false); setReviewMode(false); }}
        >
          ← New Quiz
        </button>
      </div>
    </div>
  );
}
