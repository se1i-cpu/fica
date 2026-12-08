// Japanese copy transcribed from the FICA(JP) frame in the supplied Figma file.
// English source strings remain the lookup keys so section structure stays shared.
export const japaneseCopy: Record<string, Record<string, string>> = {
  PainPointsSection: {
    'Jinseop Kwon': 'クォン・ジンソプ',
    'Firefighter, Gumi 119 Safety Center': 'ブンダン消防署・クミ119安全センター',
    'Building information is available,but it is difficult to access during actual entry and rescue operations.':
      '出動中の現場情報、特に建物構造や位置、危険物などは最近非常によく登録されています。ただし、一般的な鎮圧・救助では、そうした情報の取得が困難です。',
    'Hyeonjin Lee': 'イ・ヒョンジン',
    'Firefighter, Mokdong 119 Safety Center': 'ファソン消防署・モクトン119安全センター',
    'Building information is available to command units. However, firefighters must rely on the control center to access it':
      '指揮車には機器があるので建物情報を見やすいです。それでも防災センターに聞けばよく教えてくれますが、毎回聞かなければならない不便さがあります。',
    "What's Slowing Down": '消防現場の鎮圧時間は',
    'Firefighters on the Scene?': 'なぜ長引いてしまうのか？',
    'Based on Real Survey Responses': '実際のアンケート調査に基づく回答',
    'Entering Without Information Creates Critical Operational Risks': '情報のないまま進入することによる重大な活動リスク',
    'Without pre-entry information, firefighters face greater uncertainty and operational risk.':
      '進入前に情報がなければ、消防士はより大きな不確実性と活動上のリスクに直面します。',
    'This information gap increases psychological pressure and affects decision-making in the field.':
      'この情報の空白は心理的な負担を高め、現場での判断にも影響します。',
  },
  SolutionsSection: {
    Disconnected: '断絶された',
    'Support System': 'ケアシステム',
    'Fear of Stigma': 'スティグマへの懸念',
    Accessibility: 'アクセシビリティ',
    '64% of Firefighters': '消防士の64%',
    'Administrative Work': '膨大な報告書',
    '& Sleep Deprivation': '作成と睡眠不足',
    'Barriers to Mental Health Support:': '組織文化における',
    'Stigma & Accessibility': 'スティグマへの懸念とアクセシビリティ',
    'Concerns about stigma and limited accessibility leave 63.1% of firefighters underserved, creating barriers to meaningful recovery and psychological support.':
      '組織内のスティグマへの懸念と物理的なアクセシビリティの問題は、63.1％の隊員を心理的支援が届きにくい状況に置き、実質的な回復を妨げています',
    'Administrative Burden as a': '行政過負荷と睡眠不足',
    'Major Stress Factor': 'ストレス要因',
    'For 64% of firefighters, extensive reporting requirements and sleep deprivation are major contributors to stress. Post-incident administrative workloads continue to hinder recovery and overall well-being.':
      '消防士の64%がストレス要因の70%を膨大な報告書作成と睡眠不足と挙げるほど、現場後の行政過負荷は隊員の回復を阻む深刻な障壁です。',
    "Source: 2023 Firefighters' Mental Health Survey": '資料：2023年消防公務員メンタルヘルス調査主要結果',
    'Information Gaps Lead to Stress and Administrative Bottlenecks': '情報の空白が心理的負担と行政上のボトルネックを生む',
    'Limited situational awareness increases the risk of traumatic incidents, while the lack of':
      '現場状況の把握不足は、トラウマとなる出来事のリスクを高めます。',
    'automated logs leads to extensive post-incident reporting workloads.':
      '自動記録がないため、現場後に膨大な報告書作成が必要になります。',
  },
  PersonaSection: {
    'Minjun Kim ㅣ': 'キム・ミンジュン ｜',
    'Male, 34': '34歳 男性',
    '119 Rescue Team, Fire Station in Gyeonggi Province': 'ブンダン消防署・クミ119安全センター',
    '7 Years of Service': '7年目',
    '“Before entering, I review the robot-generated 3D map of the scene through my AR goggles. Even in dense smoke, I can move directly toward the fire source and victims without hesitation, significantly reducing response time.”':
      '「進入前にロボットが事前にマッピングした3D現場構造をゴーグルで先に確認します。濃い煙の中でも進行方向を見失わず、最短の救助経路を案内してくれるため、鎮圧時間を短縮できます。」',
    'Entering unfamiliar structures leads to lengthy search and waiting times.':
      '構造物内部の状況を把握しないまま、十分な情報のない状態で進入するため、探索及び待機時間が長くなる',
    'Firefighters are forced to rely on radio communication when accessing critical information.':
      'リアルタイムデータが指揮車にのみ集中しており、無線のみに依存して現場対応のゴールデンタイムを逃す',
    'Receive real-time hazard information before entering the scene.': '進入前に現場の危険要素をリアルタイムで受信したい',
    'Follow the fastest rescue route even in dense smoke to minimize response time.':
      '濃い煙の中でも方向の誤認なく最短救助経路の案内を受け、鎮圧時間を最小化する',
    'Yiseul Choi ㅣ': 'チェ・イスル ｜',
    'Female, 28': '28歳 女性',
    'Fire Suppression Unit, Fire Station in Gyeongsangbuk-do': 'ファソン消防署・モクトン119安全センター',
    '4 Years of Service': '4年目',
    '“Since the robot starts recording operational data before entry, the time previously spent reconstructing events and writing reports after deployment has been virtually eliminated.”':
      '「進入前にロボットがすでに現場データをリアルタイムで記録し始めるので、帰還後のデータ復旧と報告書作成に費やされていた時間がまるごとなくなりました。」',
    'Incident data must be reconstructed after operations.':
      '出動データがリアルタイムで連動されず鎮圧過程を事後再構成しなければならない',
    'Extensive paperwork consumes valuable recovery time.': '現場データが自動記録されず帰還後の書類作成に多くの時間を要する',
    'Real-time automatic data logging.': 'すべての現場活動データがリアルタイムで記録され、前処理時間を根本的に遮断したい',
    'One-click report generation from collected field data.': '先制収集されたデータに基づく報告書が自動完成され、確認ボタン一つで行政処理を終える',
    'Faster Initial Response': '初期鎮圧時間の短縮を通じて',
    'Enables Both': '',
    'Administrative Efficiency': '行政自動化',
    and: 'と',
    'Psychological Recovery': '心理ケアの革新まで実現します',
  },
  DifferentiationSection: {
    Tablet: 'タブレット',
    'A central command platform that combines 3D LiDAR mapping and real-time biometric monitoring to support remote field':
      '3Dライダー空間スキャン技術と生体データリアルタイム遠隔測定技術を通じて収集されたデータを加工し、現場鎮圧を遠隔指揮する災害管制メインコントローラーです。',
    'operations. The collected data powers faster response, AI-driven report automation, and continuous mental wellness management.':
      '迅速な鎮圧の結果として派生するAI基盤の行政自動化と心理ケアシステムを総合的に提供します。',
    '3D Spatial Intelligence & Remote Command': '3D空間マッピング及び遠隔戦術指揮',
    '3D LiDAR mapping technology visualizes interior structures before entry, allowing firefighters to identify hazards and navigate directly toward critical locations. The generated 3D model is projected through AR interfaces to improve situational awareness and response speed.':
      '3D LiDAR マッピング技術を通じて戦術ロボットが探索した内部構造データをタブレット画面に即座に可視化し、最適な3D戦術地図を生成します。生成された戦術地図は超低遅延無線通信技術を通じて隊員の戦術ゴーグルHUD画面に即座に送信・表示され、視野が遮断された環境でも不確実性のない最短進入経路をガイドします。',
    'Real-Time Biometric Monitoring': 'リアルタイムバイタルモニタリング',
    'Real-time biometric monitoring collects physiological data from firefighters during operations. AI continuously evaluates fatigue and risk levels, enabling safer crew management and more effective tactical decision-making.':
      'リアルタイムIoTデータ同期技術を通じて戦術ゴーグルから送信された隊員の生体データを出動中の状態からリアルタイムでチェックし、最適なコンディションを持つ隊員を中心に戦術任務を科学的に配置します。作戦中に深部体温と疲労度が予測熱ストレスアルゴリズム上の閾値に達するとタブレット管制画面に警告を表示すると同時に隊員のゴーグルに強制退避警告アラートを遠隔送出します。',
    'AI-Powered Mental Wellness Support': 'AI基盤の行政自動化及び心理ケア',
    'Operational data and incident records are transformed into actionable insights for recovery. AI-powered analysis supports stress management, mental wellness monitoring, and personalized post-incident care.':
      '情報空白の解消による現場鎮圧時間の短縮を通じて隊員が火災環境で受ける身体的・心理的ストレスを根本的に軽減します。作戦中にタブレットに蓄積されたAI音声認識（STT）技術データと隊員別生体信号は帰還後に消防作戦報告書の草案に自動変換され、慢性的な行政ボトルネックを解決し、蓄積された生体データに基づいて高リスク隊員を選別しカスタマイズされたメンタルヘルスケアプログラムを連動する最終的な好循環エコシステムを実現します。',
    'Tactical Robot': '戦術ロボット',
    'Deployed ahead of firefighters, this unmanned reconnaissance device explores interior structures and identifies potential hazards':
      '消防士が進入する前に火災中心部に先行投入され、室内構造を探索し崩壊リスクを診断する無人偵察デバイスです。',
    'near the fire source. It collects critical spatial data to establish safer and faster entry routes before personnel enter the scene.':
      '現場隊員が進入する前に、安全で迅速な移動経路構築のための原初データを収集します。',
    '3D LiDAR': '3Dライダー',
    'Using 3D LiDAR scanning technology, the robot rapidly maps GPS-denied indoor environments and collects structural data with high precision, creating a real-time digital representation of the scene.':
      'レーザー信号で周辺空間を精密測定する3Dライダースキャン技術を活用し、GPS信号が受信されない室内空間を高速探索し構造データを抽出する役割を果たします。',
    'Mission-Critical Durability & Data Communication': '極限環境耐久性及びデータ通信',
    'Built with aerospace-grade titanium–aluminum alloys, the robot is engineered to withstand direct flame exposure exceeding 1,000°C and severe impact from falling debris. Thermal Barrier Coating (TBC) technology, commonly used in spacecraft systems, ensures stable operation in extreme fire environments while continuously transmitting critical spatial data to firefighters in real time.':
      '火災中心部の直接的な火炎（1,000°C以上）と落下物の衝撃に耐えられるよう、ロボットのフレームには航空宇宙分野で使われるチタン-アルミニウム合金を採用しました。表面には宇宙船に適用されるプラズマセラミック放熱コーティング（TBC）処理を加え、火災中心部でもシステムダウンなく安定した偵察任務を遂行し、探索された空間データをタブレットに無線送信します。',
    'AR Tactical Goggles': '戦術ゴーグル',
    'A wearable augmented reality device that visualizes hazards and enhances situational awareness in real time. Even in low-visibility':
      '現場隊員の視野をリアルタイムで確保し、危険要素を可視化する着用型拡張現実デバイスです。',
    'fire environments, it helps firefighters identifystructures, hazards, and victims while enabling faster and safer entry operations.':
      '火災現場の中でも地形と人命を識別し、消防士の迅速な進入を遂行するデータ収集及び表示窓口です。',
    'AR Navigation & Situational Awareness': 'サーモグラフィー基盤AR視野確保',
    'By integrating real-time spatial data and hazard information, the system provides intuitive AR navigation within smoke-filled':
      '煙を透過して物体の熱分布を感知する非冷却式サーモグラフィーセンサーを搭載し、完全な暗闇の中でも視野を確保し、',
    'environments. Firefighters can quickly identify optimal routes, critical hazards, and rescue targets without losing orientation.':
      '周辺環境グラフィックをゴーグル画面に結合し、進入速度を従来比30%以上短縮します。',
    'Heat-Resistant Optical Display System': '高熱に耐える光学ディスプレイシステム',
    'Constructed with aerospace-grade PEEK composite materials, the goggles maintain structural integrity under extreme heat and impact. The optical display system remains stable even in high-temperature firefighting environments exceeding 250°C.':
      'ゴーグルの外装は大気温度250°C以上の連続使用環境でも機械的強度を維持する高性能特殊エンジニアリングプラスチック（PEEK）素材で射出成形されており、内部レイヤーには断熱性能に優れたシリカエアロゲル層を形成し、内部核心回路と隊員の顔面を高熱から完全に保護します。',
    'Real-Time Biometric & Environmental Monitoring': 'リアルタイム生体データ収集及び送信',
    'Integrated sensors continuously collect biometric and environmental data, including heart rate, oxygen saturation, and surrounding conditions. The information is transmitted in real time to command systems, enabling proactive risk assessment and safer operational decision-making':
      'ゴーグル内部に搭載された光学バイオセンサー技術を通じて隊員の心拍数と酸素飽和度、身体状態異常指標を秒単位で精密収集します。収集された信号はリアルタイムIoTデータ同期技術を経て指揮官用タブレットに無線送信され、災害管制システム駆動のための一次的な現場データ入力装置の役割を果たします。',
    "FICA's Integrated Tactical System Powered by Three Core Technologies": '3つの戦術デバイスで実現するFICAの統合技術',
  },
  BrandingSection: {
    'FICA, derived from FireFighter and Care, is an AI partner designed to support firefighters from emergency response to recovery. By connecting critical information into a single ecosystem, it enhances decision-making, safety, and operational efficiency.':
      'FICAはFIREFIGHTERとCAREの頭文字を組み合わせた名前で、消防士を中心に据えたAIパートナーサービスです。現場進入前から帰還段階まで消防士に必要なすべての情報を一つに繋げて支援するという意味を込めています。単なるツールを超え、消防士の判断と安全を共に担う戦術統合AIパートナーを目指します。',
  },
  DesignSystemSection: {
    Aa: 'あ',
    'From 13 Minutes to 5': '平均13分から5分へ',
    'A Dramatic Reduction Time': '劇的な鎮圧時間の短縮',
    'Powered by FICA': 'その始まりにFICAがあります',
  },
  OnboardingSection: {
    'Welcome, Firefighter.': 'ようこそ、隊員の皆さま。',
    'Meet FICA!': 'FICAをご紹介します。',
  },
  ServiceUISection: {
    'Sign In': 'ログイン',
    'Begin Registration': '安全な任務遂行のため、',
    'for Safer Operations': '隊員登録を開始します。',
    'Camera Check': '所属権限認証（カメラ）',
    'Verify Your Identity': '所属権限を認証します。',
    'for Tactical Access': '安全な任務遂行のため、',
    'Manual Check': '所属権限認証（手書き入力）',
    'Vital Setup': '個人バイタル設定',
    'Provide Medical Information': '緊急時に備えて、',
    'for Emergency Response': '個人バイタル情報を設定します。',
    Onboarding: 'オンボーディング',
    'Begin Your Registration': '安全な任務遂行のため、',
    Main: 'メイン画面',
    'From Dispatch to Recovery,': '出動前から帰還後まで、',
    'Everything You Need in One View': '隊員のあらゆる状態を一目で把握し、最適化します。',
    'Firefighter Dashboard': '隊員用メイン画面',
    'Commander Dashboard': '指揮官メイン画面',
    'Personalized Tactical Control System': '個人最適化基盤の直感的戦術制御システム',
    'Objective operational data replaces guesswork, enabling firefighters to respond with confidence and precision. From field command and crew management to recovery and mental wellness support, every critical function is unified within a single intuitive dashboard experience.':
      '漠然とした感覚やコンディションチェックに頼らず、信頼できる客観的定量数値を通じて完璧な出動対応態勢を整えます。現場戦術指揮から事後メンタルケアまで複雑に散在していたサービス階層を直感的なたった一枚の統合ダッシュボード画面で完璧に整理します。',
  },
  DeviceDetailsSection: {
    'Tactical Robot': '戦術ロボット',
    'Visualizing Hidden Hazards': '見えない現場の危険を可視化して',
    'for Safer Operations': '隊員様の安全な前進を支援します',
    'Safer Operations Through Advanced Reconnaissance': '戦術ロボット先行出動による現場安全',
    'Before firefighters enter the scene, the tactical robot gathers critical environmental data through integrated sensors and real-time 3D mapping. Fire sources, toxic gas levels, and victim locations are transformed into actionable intelligence, enabling faster and safer operational decisions.':
      '隊員が現場に進入する前に戦術ロボットを先行出動させ、内蔵された多重環境センサー及びリアルタイム3Dマッピング技術を通じて火点位置、有毒ガス濃度、要救助者座標を超精密データに加工します。',
    'Robot-streaming': 'ロボットリアルタイムストリーミング',
    'See the Scene Before Entry': '進入前に見えない現場を事前に把握し',
    'Thermal Vision Switching': 'サーモグラフィーモード切替',
    'Through remote tablet control, the camera can instantly switch between standard visual imaging and uncooled infrared thermal imaging, allowing firefighters to identify heat sources and hidden hazards in real time.':
      'タブレット遠隔制御でリアルタイムカメラモード切替技術を駆動し、一般可視光線視野から非冷却式赤外線サーモグラフィーモードに即座に切り替えます。',
    'System Reliability & Offline Operation': 'システム安定性及びオフライン対応',
    'A disaster-grade wireless mesh network ensures stable communication in unpredictable environments. When necessary, commanders can activate a remote manual override system to maintain operational control during critical situations.':
      '災害用無線メッシュネットワーク技術を通じて火災現場の急激な変化で発生する突発的な通信断絶及び信号不安定状況に即座に対応します。AIが自律的に判断しにくい緊急状況が発生した場合、指揮官がタブレット画面を通じて制御権を強制的に切り替える遠隔手動制御技術を駆動します。',
    'Integrated Tactical Map': '統合戦術地図',
    'Visualizing Complex Indoor Environments': '複雑な室内構造を再現し',
    'to Locate Victims and Hazards': '要救助者と危険物の位置を提供します',
    'Offline Map Download': 'オフラインマップダウンロード',
    'Using local data preset technology, tactical maps are securely stored on the device, allowing firefighters to access critical spatial information even when network connectivity is unavailable.':
      'ローカルデータプリセットダウンロード技術を通じて現場戦術地図をタブレット端末自体に事前に安全に保存します。',
    'Victim Monitoring': '要救助者現況',
    'AI-powered computer vision identifies victim locations and occupancy data in real time, enabling faster and more effective rescue operations.':
      '物体検知コンピュータビジョン技術を通じて火災現場内部の要救助者の位置と正確な人数を画面にリアルタイムで表示します。',
    'Tactical Goggles': '戦術ゴーグル',
    'Making Invisible Risks Visible for Faster Response': '見えない危険を可視化し鎮圧速度を最大化します',
    'Tactical AR Navigation': '戦術地図データを',
    'Powered by Spatial Intelligence': '基盤とした戦術ゴーグル駆動',
    'Spatial data collected by the reconnaissance robot is transformed into real-time AR guidance and HUD overlays, delivering critical navigation and hazard information directly within the firefighter\'s field of view.':
      '先行出動ロボットが収集した空間データをもとにゴーグル内部に搭載されたリアルタイムARマッピング及びヘッドアップディスプレイ技術を駆動し、高精度UIを隊員の視野にリアルタイムで投射します。',
    'Dispatch Assignment': '出動配定',
    'Assigning the Right Firefighter': '出動前、データ基盤のマッチングで',
    'Through Data-Driven Matching': '最適な隊員を配置します',
    'Intelligent Dispatch Assignment System': 'カスタマイズ出動配定システム',
    'Real-time biometric data is analyzed to generate automated assignment scores for each firefighter. Personnel with unstable physiological conditions are automatically excluded from deployment recommendations, ensuring optimal crew readiness and operational safety.':
      '生体遠隔測定技術を通じて戦術ゴーグルが収集した隊員のリアルタイムバイタルデータを分析し、自動マッチングスコアを画面に算出します。身体指標が不安定な隊員を強制配定から自動で除外します。',
    'Vital Status': 'バイタル現況板',
    'Analyzing Vital Data in Real Time': '出動後、リアルタイムバイタルを精密分析し',
    'to Support Safer Operations': '隊員の状態を管制します',
    'Vital Monitoring': 'バイタル管制及び',
    '& Crew Rotation Alerts': '交代アラート',
    'Predictive heat-stress algorithms continuously analyze real-time biometric data. When vital indicators reach critical thresholds, instant visual alerts support timely crew rotation and safer field operations.':
      '予測熱ストレスアルゴリズム技術を通じて現況板に表示される隊員のバイタルをリアルタイムで精密分析します。生体指標が危険閾値に達した瞬間、タブレット画面に視覚的警告を表示します。',
  },
  SmartAdminSection: {
    Appointment: '相談予約',
    'Program Detail': 'プログラム詳細情報',
    'Smart Administration': 'スマート行政',
    'Reducing Administrative Burden': '現場ログデータの報告書自動化を通じて',
    'Through Automation': '行政負担を軽減します',
    'Mental Care': '心理ケア',
    'Managing Psychological Aftereffects': '現場での心理的負荷を取り除き、',
    'for Sustainable Operations': '明日へ進むことのできる心の回復力を支援します',
    'Professional Counseling Support': '専門心理カウンセラー相談チャット及び対面予約',
    'Connect with certified mental health professionals through private real-time counseling and appointment scheduling. Personalized support is provided based on individual stress and recovery data to promote long-term psychological resilience.':
      '現場ストレスと心的外傷後ストレス障害の体系的な管理のため、専門心理カウンセラーとリアルタイムで対話できる安全な1:1非公開チャットウィンドウを提供します。現場対面相談への即時連携予約ができる統合システムを支援します。',
    'Self-Assessment & AI Analysis Report': '自己診断及びAI分析レポート',
    'AI analyzes self-assessments and accumulated biometric data to evaluate current stress levels. Personalized reports provide actionable insights for continuous mental health management and recovery.':
      '自己診断とAI分析アルゴリズムを通じて信頼できる客観的なデータで可視化します。蓄積された診断データと自己診断を分析し、現在のストレス状態を精密に診断し、これに基づいたカスタマイズ分析レポートを提供します。',
    'Personalized Recovery Program Recommendation': 'パーソナライズド回復プログラム推薦システム',
    'Based on AI psychological analysis reports and real-time stress indicators, personalized recovery programs are recommended to support each firefighter\'s mental well-being.':
      'AI心理分析レポートとリアルタイムストレス指標に基づき、隊員一人一人の心理状態に最適化されたカスタマイズ回復コンテンツを提案します。',
  },
  CTASection: {
    'From Response to Recovery, Powered by FICA': '安全な消防業務、その始まりにFICAがあります',
    'Faster entry, reduced administrative burden, and continuous mental care. FICA creates a complete cycle that supports firefighters from dispatch to recovery.':
      'データに基づく戦術制御システムが実現する迅速な鎮圧は、帰還後の行政ボトルネックを解消し、隊員の心の回復へとつながる好循環を生み出します。',
  },
  Footer: {
    'Yookyung Han': '韓有京',
    'Seungmin Noh': '盧承民',
    'Sewon Jang': '張世元',
  },
}
