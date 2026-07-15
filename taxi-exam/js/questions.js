const QUESTION_BANK = [
  {
    "id": "TL1",
    "category": "交通法規",
    "type": "truefalse",
    "question": "臨時停車係指車輛因上、下人、客、裝卸物品,其引擎未熄火,停止時間未滿10分鐘,保持立即行駛之狀態。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL2",
    "category": "交通法規",
    "type": "truefalse",
    "question": "為維護道路交通安全與暢通,警察機關於必要時,得指定某線道路禁止車輛通行。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL3",
    "category": "交通法規",
    "type": "truefalse",
    "question": "為維護道路交通安全與暢通,警察機關於必要時,得禁止停車及臨時停車。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL4",
    "category": "交通法規",
    "type": "truefalse",
    "question": "道路因遇突發事故,足使交通陷於停滯時,執行交通勤務之警察,得調撥車道讓車輛通行。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL5",
    "category": "交通法規",
    "type": "truefalse",
    "question": "違規停車之取締,不得由交通助理人員逕行執行之。",
    "answer": false,
    "explanation": "此敘述錯誤，法規並不完全禁止或另有例外。",
    "mnemonic": "⚠️ 法規允許或有例外"
  },
  {
    "id": "TL6",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人闖平交道,不得逕行舉發。",
    "answer": false,
    "explanation": "此違規行為依法不可逕行舉發，須當場攔檢。",
    "mnemonic": "🚫 逕行舉發有範圍限制"
  },
  {
    "id": "TL7",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人搶越行人穿越道,得逕行舉發。",
    "answer": true,
    "explanation": "此違規行為依法可由警察逕行舉發，無須當場攔檢。",
    "mnemonic": "📸 「得逕行」=可以不用攔車直接開單"
  },
  {
    "id": "TL8",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人違規停車,經各級學校交通服務隊現場導護人員簽證檢舉者,得逕行舉發。",
    "answer": true,
    "explanation": "此違規行為依法可由警察逕行舉發，無須當場攔檢。",
    "mnemonic": "📸 「得逕行」=可以不用攔車直接開單"
  },
  {
    "id": "TL9",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人聞救護車之警號不立即避讓者,得逕行舉發。",
    "answer": true,
    "explanation": "此違規行為依法可由警察逕行舉發，無須當場攔檢。",
    "mnemonic": "📸 「得逕行」=可以不用攔車直接開單"
  },
  {
    "id": "TL10",
    "category": "交通法規",
    "type": "truefalse",
    "question": "經以科學儀器取得證據資料證明汽車駕駛人行為違規者,得逕行舉發。",
    "answer": true,
    "explanation": "此違規行為依法可由警察逕行舉發，無須當場攔檢。",
    "mnemonic": "📸 「得逕行」=可以不用攔車直接開單"
  },
  {
    "id": "TL11",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人違規超車之行為,不得以移動式相機取得之證據,據以逕行舉發。",
    "answer": false,
    "explanation": "此敘述錯誤，法規並不完全禁止或另有例外。",
    "mnemonic": "⚠️ 法規允許或有例外"
  },
  {
    "id": "TL12",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人未依規定變換車道之違規行為,不得以移動式相機取得之證據,據以逕行舉發。",
    "answer": false,
    "explanation": "此敘述錯誤，法規並不完全禁止或另有例外。",
    "mnemonic": "⚠️ 法規允許或有例外"
  },
  {
    "id": "TL13",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人行車超速之違規行為,不得以移動式相機取得之證據,據以逕行舉發。",
    "answer": false,
    "explanation": "此敘述錯誤，法規並不完全禁止或另有例外。",
    "mnemonic": "⚠️ 法規允許或有例外"
  },
  {
    "id": "TL14",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人未依規定繫安全帶之違規行為,不得以移動式相機取得之証據,據以逕行舉發。",
    "answer": false,
    "explanation": "此敘述錯誤，法規並不完全禁止或另有例外。",
    "mnemonic": "⚠️ 法規允許或有例外"
  },
  {
    "id": "TL15",
    "category": "交通法規",
    "type": "truefalse",
    "question": "交通違規之受處罰人接獲違反道路交通管理事件通知單後,不服舉發事實者,應於30日內,向處罰機關陳述意見。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL16",
    "category": "交通法規",
    "type": "truefalse",
    "question": "交通違規之受處罰人未依通知所定期限前往指定處所聽候裁決,且未依規定期限繳納罰鍰結案者,處罰機關得逕行裁決之。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL17",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人未繳清其所有違反道路交通管理處罰條例之罰鍰前,不得向公路監理機關辦理各項登記。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL18",
    "category": "交通法規",
    "type": "truefalse",
    "question": "車輛駕駛人違反道路交通管理處罰條例,依法應負刑事責任者,一律移送該管地方法院檢察署處理。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL19",
    "category": "交通法規",
    "type": "truefalse",
    "question": "報廢登記之汽車仍行駛者,除罰鍰及禁止行駛外,其車輛並沒入之。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL20",
    "category": "交通法規",
    "type": "truefalse",
    "question": "變造汽車牌照,使不能辨認其牌號,處汽車所有人新臺幣2,400元以上,4,800元以下罰鍰,並責令申請換領牌照。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL21",
    "category": "交通法規",
    "type": "truefalse",
    "question": "塗改客車車身標明之載客人數,與原核定數量不符,處汽車所有人新臺幣2,400元以上,4,800元以下罰鍰,並責令改正。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL22",
    "category": "交通法規",
    "type": "truefalse",
    "question": "引擎號碼,與原登記位置不符,處汽車駕駛人新臺幣2,400元以上4,800元以下罰鍰,並責令申改正。",
    "answer": false,
    "explanation": "罰則內容與法條規定不符。",
    "mnemonic": "💸 金額或對象錯誤"
  },
  {
    "id": "TL23",
    "category": "交通法規",
    "type": "truefalse",
    "question": "牌照遺失,不報請公路主管機關補發,處汽車所有人新臺幣300元以上600元以下罰鍰,並可禁止其行駛。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL24",
    "category": "交通法規",
    "type": "truefalse",
    "question": "號牌污穢,非行車途中因遇雨、雪道路泥濘所致,處汽車所有人新臺幣300元以上600元以下罰鍰,並責令改正。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL25",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車應裝置自動計費器、車頂燈、執業登記證插座,缺一不可。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL26",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車不可在前、後兩邊玻璃門上黏貼不透明反光紙。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL27",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車逾期2個月以上未參加定期檢驗者,除依規定罰鍰外,並吊扣其牌照,至檢驗合格後發還。",
    "answer": false,
    "explanation": "罰則內容與法條規定不符。",
    "mnemonic": "💸 金額或對象錯誤"
  },
  {
    "id": "TL28",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車逾期6個月以上未參加定期檢驗者,除依規定罰鍰外,並註銷其牌照。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL29",
    "category": "交通法規",
    "type": "truefalse",
    "question": "經檢驗不合格之汽車,於3個月內仍未修復並申請覆驗,或覆驗仍不合格者,吊扣其牌照。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL30",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車因交通事故遭受重大損壞修復後,應申請公路主管機關施行臨時檢驗。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL31",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車所有人在1年內違反「應施行臨時檢驗」規定2次以上者,除依規定罰鍰外,並吊扣牌照3個月。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL32",
    "category": "交通法規",
    "type": "truefalse",
    "question": "駕駛執照業經吊銷、註銷仍駕車之違規,駕駛執照應扣繳之。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL33",
    "category": "交通法規",
    "type": "truefalse",
    "question": "駕駛執照吊扣期間駕車之違規,應吊銷其駕駛執照。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL34",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人闖越平交道,應接受道路交通安全講習。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL35",
    "category": "交通法規",
    "type": "truefalse",
    "question": "公路主管機關對於道路交通法規之重大修正,必要時得通知職業汽車駕駛人參加道路交通安全講習。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL36",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人違規,依規定需受講習,無故不到者處罰鍰。經再通知依限參加講習,逾期6個月以上仍不參加者,吊扣其駕駛執照6個月。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL37",
    "category": "交通法規",
    "type": "truefalse",
    "question": "職業汽車駕駛人,不依規定期限參加駕駛執照審驗,逾期半年以上者,逕行註銷其駕駛執照。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL38",
    "category": "交通法規",
    "type": "truefalse",
    "question": "因未參加駕駛執照審驗,經逕行註銷駕駛執照之職業汽車駕駛人,得申請換發同等車類之普通駕駛執照。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL39",
    "category": "交通法規",
    "type": "truefalse",
    "question": "在設有禁止變換車道線之路段,可以迴車載客。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL40",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人於行駛道路時,以手持方式使用行動電話、電腦或其他相類功能裝置進行撥接、通話、數據通訊或其他有礙駕駛安全之行為者,處新臺幣3,000元罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL41",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車於高速公路行駛,未保持安全距離,處汽車駕駛人新臺幣3,000元以上6,000元以下罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL42",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車於高速公路行駛,未依規定使用路肩,處汽車駕駛人新臺幣3,000元以上6,000元以下罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL43",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車於高速公路行駛,佔用超車道致堵塞超車道行車者,處汽車駕駛人新臺幣6,000元以上1萬2,000元以下罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL44",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車司機已善盡告知義務後,乘客沒有依規定繫安全帶時,依規定是處罰該乘客。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL45",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車內黏貼有交通部製作的「請繫妥安全帶」告知標語貼紙,或者是計程車司機另以其他相關文字、圖畫或以口頭、語音等各種方式提醒乘客注意依規定繫安全帶後,都已經符合計程車司機已善盡告知義務的規定。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL46",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車司機盡到告知義務後,乘客繫不繫安全帶就是乘客自己要負責,與計程司機朋友沒有關係;如果遇到不願意繫安全帶的乘客,司機朋友不要動氣,也沒有必要跟乘客爭執。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL47",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人,未向公路主管機關辦理執業登記,領取執業登記證,即行執業者,處新臺幣1,500元以上3,600元以下罰鍰。",
    "answer": false,
    "explanation": "罰則內容與法條規定不符。",
    "mnemonic": "💸 金額或對象錯誤"
  },
  {
    "id": "TL48",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人,不依規定辦理執業登記,經處罰仍不辦理者,吊銷其駕駛執照。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL49",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人,不依規定期限,參加年度查驗者,依規定罰鍰,逾期3個月以上仍不辦理者,廢止其執業登記。",
    "answer": false,
    "explanation": "罰則內容與法條規定不符。",
    "mnemonic": "💸 金額或對象錯誤"
  },
  {
    "id": "TL50",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人經依道路交通管理處罰條例第36條第4項規定廢止執業登記者,未滿2年不得再行辦理執業登記。",
    "answer": false,
    "explanation": "此敘述錯誤，法規並不完全禁止或另有例外。",
    "mnemonic": "⚠️ 法規允許或有例外"
  },
  {
    "id": "TL51",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車執業登記證,未依規定安置車內指定之插座者,處新臺幣1,500元罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL52",
    "category": "交通法規",
    "type": "truefalse",
    "question": "合格之計程車駕駛人,不論犯何種罪,均需俟有罪判決確定後才可吊扣或廢止其執業登記證。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL53",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人經廢止執業登記者,其執業登記證由公路主管機關收繳之。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL54",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人於公路車站攬客營運,並不違反規定。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL55",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人任意拒載乘客者,處新臺幣600元以上1,200元以下罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL56",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人故意繞道行駛者,處新臺幣600元以上1,200元以下罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL57",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人駕駛汽車行經行人穿越道時,行人應暫停讓車輛先行通過。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL58",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人交會時,在峻狹坡路,上坡車未讓下坡車先行者,應處罰鍰。",
    "answer": false,
    "explanation": "罰則內容與法條規定不符。",
    "mnemonic": "💸 金額或對象錯誤"
  },
  {
    "id": "TL59",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人在前行車之左側超車者,應處罰鍰。",
    "answer": false,
    "explanation": "罰則內容與法條規定不符。",
    "mnemonic": "💸 金額或對象錯誤"
  },
  {
    "id": "TL60",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人轉彎時,直行車不讓轉彎車先行者,應處罰鍰。",
    "answer": false,
    "explanation": "罰則內容與法條規定不符。",
    "mnemonic": "💸 金額或對象錯誤"
  },
  {
    "id": "TL61",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人轉彎時,除禁止行人穿越路段外,不暫停讓行人優先通行者,應處罰鍰。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL62",
    "category": "交通法規",
    "type": "truefalse",
    "question": "在禁止左轉路段,因未設禁止迴車標誌,故汽車駕駛人迴車並不違反規定。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL63",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人行經有燈光號誌管制之交岔路紅燈右轉者,並無處罰規定。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL64",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人因前方路段塞車,為趕時間可在鐵路平交道倒車。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL65",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人因洽商急事且短時間即可結束,得在快車道臨時停車。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL66",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人在交岔路口10公尺內臨時停車者,應處罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL67",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人因找不到停車位且須洽商急事,得在消防車出、入口5公尺內臨時停車者。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL68",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人駕駛汽車發生故障不能行駛,不設法移置於無礙交通之處者,應處罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL69",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人駕駛汽車發生故障不能行駛,於移置前,依規定在車輛前、後適當距離樹立車輛故障標誌,事後不除去者,並無處罰規定。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL70",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人利用汽車犯罪,在判決確定前,得視情形暫扣其駕駛執照,禁止其駕駛。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL71",
    "category": "交通法規",
    "type": "truefalse",
    "question": "肇事致人受傷案件,將肇事汽車標繪後,即可移置不妨礙交通之處所,不須經當事人同意。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL72",
    "category": "交通法規",
    "type": "truefalse",
    "question": "處罰條例之處罰,其為吊扣車輛牌照者,因處分後該車輛所有權移轉得免於執行。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL73",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人違反停車規定,經舉發後,不遵守交通勤務警察責令改正者,得連續舉發之。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL74",
    "category": "交通法規",
    "type": "truefalse",
    "question": "逕行舉發汽車行車速度超過規定之最高速限之情形,其違規行駛經過一個路口以上者,得連續舉發。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL75",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人違反道路交通管理事件,受吊扣執業登記證,而未將執業登記證送交其辦理執業登記之警察機關者,當場暫代保管其計程車駕駛人執業登記證。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL76",
    "category": "交通法規",
    "type": "truefalse",
    "question": "小型汽車內外車道均可行駛,行駛速度較慢時,應在內側車道行駛,但不得任意變換車道行駛。",
    "answer": false,
    "explanation": "此敘述錯誤，法規並不完全禁止或另有例外。",
    "mnemonic": "⚠️ 法規允許或有例外"
  },
  {
    "id": "TL77",
    "category": "交通法規",
    "type": "truefalse",
    "question": "小型車臨時停車應依車輛順行方向緊靠道路右側,其右側前後輪胎外距離緣石或路面邊緣不得逾60公分。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL78",
    "category": "交通法規",
    "type": "truefalse",
    "question": "小型車臨時停車應依車輛順行方向緊靠道路右側,但單行道可左側臨時停車。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL79",
    "category": "交通法規",
    "type": "truefalse",
    "question": "不可在劃有分向限制線路段迴車。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL80",
    "category": "交通法規",
    "type": "truefalse",
    "question": "不可在禁止超車線、禁止變換車道線之路段迴車。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL81",
    "category": "交通法規",
    "type": "truefalse",
    "question": "右轉彎時,應距交岔路口30公尺前顯示方向燈或手勢,駛至路口後再行右轉。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL82",
    "category": "交通法規",
    "type": "truefalse",
    "question": "四車道以上道路,其設有劃分島劃分快慢車道,在慢車道上行駛之車輛不得左轉。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL83",
    "category": "交通法規",
    "type": "truefalse",
    "question": "左右轉彎車不可佔用直行車車道暫停,致妨礙直行車通行。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL84",
    "category": "交通法規",
    "type": "truefalse",
    "question": "由同向二車道進入一車道,應讓直行車道之車輛先行,無直行車道者,外車道之車輛應讓內車道之車輛先行。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL85",
    "category": "交通法規",
    "type": "truefalse",
    "question": "違反道路交通管理事件吊銷駕駛執照處分者,併吊銷其執業登記證。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL86",
    "category": "交通法規",
    "type": "truefalse",
    "question": "申請個人車行應連續持有有效之計程車駕駛人執業登記證6年以上者。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL87",
    "category": "交通法規",
    "type": "truefalse",
    "question": "申請個人計程車行者之資格:年齡需在30歲以上,65歲以下,連續持有有效之執業登記證6年以上。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL88",
    "category": "交通法規",
    "type": "truefalse",
    "question": "申請個人經營計程車客運業者,不得兼營其他汽車運輸業或受僱於其他運輸業。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL89",
    "category": "交通法規",
    "type": "truefalse",
    "question": "交岔路口、公共汽車招呼站15公尺內,不得臨時停車。",
    "answer": false,
    "explanation": "此敘述錯誤，法規並不完全禁止或另有例外。",
    "mnemonic": "⚠️ 法規允許或有例外"
  },
  {
    "id": "TL90",
    "category": "交通法規",
    "type": "truefalse",
    "question": "交岔路口中設置黃色網狀線,係告示汽車駕駛人禁止於網狀線區域內臨時停車。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL91",
    "category": "交通法規",
    "type": "truefalse",
    "question": "車輛行至有「讓」標誌路口,可不必停等讓車,逕行通過。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL92",
    "category": "交通法規",
    "type": "truefalse",
    "question": "交岔路口有警察指揮,又有燈光號誌,應以燈光號誌為準。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL93",
    "category": "交通法規",
    "type": "truefalse",
    "question": "交岔路口無警察指揮,又無燈光號誌,如兩路均為支線道,或幹道時,左方車應讓右方車先行。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL94",
    "category": "交通法規",
    "type": "truefalse",
    "question": "交通違規行為,自行為成立之日起,超過1個月不得舉發。",
    "answer": false,
    "explanation": "此敘述錯誤，法規並不完全禁止或另有例外。",
    "mnemonic": "⚠️ 法規允許或有例外"
  },
  {
    "id": "TL95",
    "category": "交通法規",
    "type": "truefalse",
    "question": "交通標誌中八角型紅底白字「停」,意表駕駛人應停車觀察,認為安全時,方得再開。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL96",
    "category": "交通法規",
    "type": "truefalse",
    "question": "因雨、霧視線不清或道路上臨時發生障礙,應減速慢行。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL97",
    "category": "交通法規",
    "type": "truefalse",
    "question": "在山路行車,靠山壁車輛,應讓道路道路外緣車優先通過。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL98",
    "category": "交通法規",
    "type": "truefalse",
    "question": "在公車招呼站10公尺內,不得停車,但可臨時停車不超過3分鐘。",
    "answer": false,
    "explanation": "此敘述錯誤，法規並不完全禁止或另有例外。",
    "mnemonic": "⚠️ 法規允許或有例外"
  },
  {
    "id": "TL99",
    "category": "交通法規",
    "type": "truefalse",
    "question": "在市區或交通頻繁處,汽車向同一方向行駛時,前車與後車應保持隨時可以煞停之距離。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL100",
    "category": "交通法規",
    "type": "truefalse",
    "question": "在交岔路口、公共汽車招呼站10公尺內或消防車出、入口5公尺內得臨時停車。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL101",
    "category": "交通法規",
    "type": "truefalse",
    "question": "在交岔路口有紅綠燈號誌及交通警察指揮時,以警察指揮為主。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL102",
    "category": "交通法規",
    "type": "truefalse",
    "question": "在設有快慢車道分隔線之慢車道上,時速不得超過40公里。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL103",
    "category": "交通法規",
    "type": "truefalse",
    "question": "在禁止左轉路段迴車者,處吊扣駕駛執照1個月。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL104",
    "category": "交通法規",
    "type": "truefalse",
    "question": "在路邊劃有停放車輛線之處所停車營業者,處新臺幣600元以上1200元以下罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL105",
    "category": "交通法規",
    "type": "truefalse",
    "question": "在鐵路平交道可做為超車、迴車、倒車、臨時停車或停車。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL106",
    "category": "交通法規",
    "type": "truefalse",
    "question": "如遇老幼婦孺在行人穿越道上行動緩慢,應按鳴喇叭促其快步通過。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL107",
    "category": "交通法規",
    "type": "truefalse",
    "question": "行車速度,依標誌或標線之規定,無標誌或標線者,在市區道路時速不得超過50公里,在郊區道路時速不得超過60公里。",
    "answer": false,
    "explanation": "此敘述錯誤，法規並不完全禁止或另有例外。",
    "mnemonic": "⚠️ 法規允許或有例外"
  },
  {
    "id": "TL108",
    "category": "交通法規",
    "type": "truefalse",
    "question": "行車速度在無速限標誌標線且設有快慢車道分隔線之慢車道,時速不得超過50公里。",
    "answer": false,
    "explanation": "此敘述錯誤，法規並不完全禁止或另有例外。",
    "mnemonic": "⚠️ 法規允許或有例外"
  },
  {
    "id": "TL109",
    "category": "交通法規",
    "type": "truefalse",
    "question": "行近無號誌之圓環路口應讓已進入圓環之車輛先行。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL110",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車未依規定參加定期檢驗者,逾期1個月以上者吊扣其牌照。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL111",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車未依規定參加定期檢驗者,逾期6個月以上者,註銷其牌照。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL112",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車在迴轉時,應暫停並顯示左轉燈光或手勢,看清確無來往車輛並注意行人通過,始得迴轉。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL113",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車在雙向二車道行駛時,在劃有行車分向線之路段,在超車時可以超越,但不得併行競駛。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL114",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車在彎路、坡路、狹路、橋樑、隧道、鐵路平交道等處,不得迴車。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL115",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人可於鐵路、公路車站或其他交通頻繁處所違規攬客營運。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL116",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人行經多車道之圓環,應讓內側車道之車輛先行。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL117",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人行經有燈光號誌管制之交岔路口闖紅燈者,處新臺幣1,800元以上3,600元以下罰鍰。",
    "answer": false,
    "explanation": "罰則內容與法條規定不符。",
    "mnemonic": "💸 金額或對象錯誤"
  },
  {
    "id": "TL118",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人於公路車站或其他交通頻繁處所違規攬客營運,處新臺幣1,500元以上3,000元以下罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL119",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人連續駕車超過8小時,如應歸責於汽車所有人者,吊扣其汽車牌照3個月。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL120",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人僅需具有優良駕駛技術,不需具備急救的常識和技能。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL121",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人駕駛汽車,行經泥濘或積水道路,不減速慢行,致污濕他人身體、衣物者處新臺幣600元以上1,800元以下罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL122",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人駕駛汽車違反道路交通安全規則,因而肇事致人受傷者,記違規點數3點。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL123",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人任意駛出邊線,或任意跨越兩條車道行駛處新臺幣600元以上1,200元以下罰鍰。",
    "answer": false,
    "explanation": "罰則內容與法條規定不符。",
    "mnemonic": "💸 金額或對象錯誤"
  },
  {
    "id": "TL124",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人在6個月內,違規記點共達6點以上者,吊扣駕駛執照2個月。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL125",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人在半年內,違規記點共達6點以上者,應施予道路交通安全講習。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL126",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人利用汽車犯罪,經判決有期徒刑以上之刑確定者,吊銷其駕駛執照。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL127",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人於行駛道路時,使用手持式行動電話進行撥接或通話者處新臺幣3,000元罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL128",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人於行駛道路遇紅燈或塞車時,可使用手持式行動電話進行撥接或通話。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL129",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人違規不依規定繳納罰鍰者,得以易處吊扣牌照或駕照。",
    "answer": false,
    "explanation": "罰則內容與法條規定不符。",
    "mnemonic": "💸 金額或對象錯誤"
  },
  {
    "id": "TL130",
    "category": "交通法規",
    "type": "truefalse",
    "question": "曾犯恐嚇取財罪,經判決拘役,但易科罰金者,即可報考計程車駕駛人執業登記證。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL131",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人駕駛汽車,行近鐵路平交道,應即將時速減低至15公里以下。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL132",
    "category": "交通法規",
    "type": "truefalse",
    "question": "車行僱用無執業登記證之人駕駛計程車可處新臺幣9,000元罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL133",
    "category": "交通法規",
    "type": "truefalse",
    "question": "為了避免執業登記證遺失、褪色等麻煩,可自行影印登記證放置指定插座內營業。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL134",
    "category": "交通法規",
    "type": "truefalse",
    "question": "為維護自身安全,計程車駕駛人載客至郊區或偏遠地區時,到達目的地後不要熄滅大燈或引擎,並隨時保持上路狀態,以便及時反應。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL135",
    "category": "交通法規",
    "type": "truefalse",
    "question": "為避免陽光直射及冷氣外洩,可在車窗或擋風玻璃上粘貼反光紙。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL136",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車內裝設計費錶不可擅自更動,亦不得停止使用及逾額收費。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL137",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車在設有停車上客處標誌之路段,應在指定之上客處搭載乘客,不得沿途攬載。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL138",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車客運業由其駕駛人自備車輛參與經營者,應與駕駛人就權利義務事項預定公平合理之書面契約。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL139",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車為了增加收入,可以在車輛車身上張貼廣告,車頂廣告架不需檢驗就可以安裝上路。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL140",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車計費表之檢定、檢查機關是經濟部標準檢驗局。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL141",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車計費表因損壞須修理時,應於修理完成後駛往當地度量衡檢定機構申請複檢。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL142",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車計費表為應經檢定法定度量衡器,必須經檢定合格,並附加合格印證,才可以使用。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL143",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車執業登記證未依規定安置車內指定之插座者,處新臺幣1,500元罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL144",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車發生故障不能行駛,不設法移置於無礙交通之處或於移置前,未依規定在車輛前、後適當地點樹立車輛故障標誌或事後不除去者,處新臺幣1,500元以上3,000元以下罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL145",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車執業登記證以他物遮蔽者,處新臺幣3,000元罰鍰。",
    "answer": false,
    "explanation": "罰則內容與法條規定不符。",
    "mnemonic": "💸 金額或對象錯誤"
  },
  {
    "id": "TL146",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人未向警察機關辦理執業登記,即行執業者,處新臺幣1,500元以上3,600元以下之罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL147",
    "category": "交通法規",
    "type": "truefalse",
    "question": "在狹窄坡路,上坡車應讓下坡車先行。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL148",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車載客,於火車站等處所前,如設有計程車招呼站,則計程車於下客後,可就地再搭載其他乘客營運。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL149",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人受僱更動,應於15日內申報車行異動。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL150",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人載客駛離營業區外,抵達目的地後應立即折返,並可於中途攬載乘客。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL151",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人執業登記事項,如有異動應於事實發生後20日內,持有關證明文件向原發證警察機關辦理異動申報。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL152",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車應於車身兩側後門加漆號牌及公司行號或個人名稱,後窗玻璃亦須加漆牌照號碼。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL153",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程駕駛人任意拒載乘客或故意繞道行駛者,處新臺幣900元以上至1,200元以下罰鍰。",
    "answer": false,
    "explanation": "罰則內容與法條規定不符。",
    "mnemonic": "💸 金額或對象錯誤"
  },
  {
    "id": "TL154",
    "category": "交通法規",
    "type": "truefalse",
    "question": "執業登記證及其副證應檢同國民身分證、職業駕駛執照及執業事實證明文件，於每年出生月份之前後一個月內，至原發證之警察機關查驗。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL155",
    "category": "交通法規",
    "type": "truefalse",
    "question": "閃光號誌路口,號誌閃紅燈方向為幹道,號誌閃黃燈方向為支道。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL156",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車號牌污穢、不洗刷清楚或為他物遮蔽,非行車途中因遇雨、雪道路泥濘所致者,處新臺幣300元以上600元以下罰鍰,並責令改正或禁止行駛。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL157",
    "category": "交通法規",
    "type": "truefalse",
    "question": "路邊劃有停放車輛線之處所不得停車營業。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL158",
    "category": "交通法規",
    "type": "truefalse",
    "question": "駕車不依規定通過行人穿越道,致使行人傷亡時,依法應負刑責者加重其刑三分之一。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL159",
    "category": "交通法規",
    "type": "truefalse",
    "question": "駕駛人見消防車、救護車等警號不立即避讓,應處罰鍰及記違規點數2點之處分。",
    "answer": false,
    "explanation": "罰則內容與法條規定不符。",
    "mnemonic": "💸 金額或對象錯誤"
  },
  {
    "id": "TL160",
    "category": "交通法規",
    "type": "truefalse",
    "question": "駕駛汽車肇事,無人受傷或死亡且車輛尚能行駛,應儘速將車輛位置標繪移置路邊,才不致影響交通。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL161",
    "category": "交通法規",
    "type": "truefalse",
    "question": "駕駛人受僱車行如有變更,應於10日內辦理執業登記證異動申報。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL162",
    "category": "交通法規",
    "type": "truefalse",
    "question": "駕駛汽車行經泥濘或積水道路,不減速慢行,致污濕他人身體、衣物者,處新臺幣600元以上1,800元以下罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL163",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車不得懸掛窗簾或黏貼不透明之色紙或隔熱紙。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL164",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人停止執業繳回執業登記證者,保留其執業資格1年,逾期須重新辦理。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL165",
    "category": "交通法規",
    "type": "truefalse",
    "question": "除年滿65歲者須每年換發新證至年滿70歲外，執業登記證每3年換發1次，執業登記證屆期未換發者，失其效力，計程車駕駛人應重新申請辦理執業登記，始得執業。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL166",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人執業登記事項如有異動,應於事實發生後20日內持有關證明文件向原發證警察機關辦理申報異動。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL167",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人新領或換發執業登記證後,距年度查驗期間未滿半年者,得隔年再行辦理。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL168",
    "category": "交通法規",
    "type": "truefalse",
    "question": "職業汽車駕駛人得憑因逾期審驗被註銷之職業駕駛執照,申請換發同等車類之普通駕駛執照。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL169",
    "category": "交通法規",
    "type": "truefalse",
    "question": "職業駕駛人之駕駛執照,應自發照之日起,每滿3年審驗1次,並於審驗日期前後1個月內向監理單位申請審驗。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL170",
    "category": "交通法規",
    "type": "truefalse",
    "question": "職業駕駛自發照之日起每滿2年至監理機關審驗1次,年滿60歲(以上)仍繼續執業者得每年檢具合格體檢表換領1年之有效職業駕照,最高至年滿70歲止。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL171",
    "category": "交通法規",
    "type": "truefalse",
    "question": "轉彎車應讓直行車輛先行,但直行車尚未進入交岔路口,而轉彎車輛己達中心處開始轉彎,直行車應讓轉彎車先行。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL172",
    "category": "交通法規",
    "type": "truefalse",
    "question": "闖紅燈或平交道當場不能或不宜攔截掣單舉發者,得逕行舉發之。",
    "answer": true,
    "explanation": "此違規行為依法可由警察逕行舉發，無須當場攔檢。",
    "mnemonic": "📸 「得逕行」=可以不用攔車直接開單"
  },
  {
    "id": "TL173",
    "category": "交通法規",
    "type": "truefalse",
    "question": "駕車起步進入車道或變換車道前,應先顯示方向燈,注視後視鏡及頭部擺動查看隔鄰車道車輛動態,藉以消除後視鏡之盲區。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL174",
    "category": "交通法規",
    "type": "truefalse",
    "question": "車輛所有人、駕駛人,接獲違反道路交通管理事件通知單後,於30日內得不經裁決,逕依罰鍰基準規定,向指定處所繳納結案。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL175",
    "category": "交通法規",
    "type": "truefalse",
    "question": "在山路行車靠山壁車未讓道路外緣車優先通過者,處以罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL176",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人在快車道依規定駕車行駛,因行人或慢車不依規定,擅自進入快車道,而致人受傷或死亡,依法應負刑事責任者,減輕其刑。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL177",
    "category": "交通法規",
    "type": "truefalse",
    "question": "在未劃設車道線、行車分向線或分向限制線之道路,或設有快慢車道分隔線之慢車道,時速不得超過30公里。",
    "answer": false,
    "explanation": "此敘述錯誤，法規並不完全禁止或另有例外。",
    "mnemonic": "⚠️ 法規允許或有例外"
  },
  {
    "id": "TL178",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車行駛於雙向二車道,在劃有行車分向線之路段,超車時得駛越,但不能併行競駛。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL179",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車在雙向二車道行駛時,在劃有分向限制線之路段,可以在該路段駛入對方來車之車道內。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL180",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車行駛至交岔路口,其行進轉彎,遇有交通指揮人員指揮與燈光號誌並用時,以交通指揮人員之指揮為準。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL181",
    "category": "交通法規",
    "type": "truefalse",
    "question": "車輛除行駛於單行道外,均應靠右行駛,但遇有特殊情況,必須行駛左側道路時,應減速慢行,並注意前方來車及行人。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL182",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車行經多車道之圓環,應讓外側車道之車輛先行。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL183",
    "category": "交通法規",
    "type": "truefalse",
    "question": "欲超越同一車道之前車時,須先鳴喇叭兩單響或變換燈光一次,俟前車減速靠邊,或以手勢表示允讓後,始得超越。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL184",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車行駛至交岔路口欲左轉彎時,應距交岔路口20公尺前顯示方向燈或手勢,行達交岔路口中心處左轉,並不得佔用來車道搶先左轉。",
    "answer": false,
    "explanation": "此敘述錯誤，法規並不完全禁止或另有例外。",
    "mnemonic": "⚠️ 法規允許或有例外"
  },
  {
    "id": "TL185",
    "category": "交通法規",
    "type": "truefalse",
    "question": "交岔路口有交通指揮人員指揮,又有燈光號誌,應以燈光號誌為準。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL186",
    "category": "交通法規",
    "type": "truefalse",
    "question": "在設有劃分島劃分快慢車道,在慢車道上行駛之車輛,不得右轉。",
    "answer": false,
    "explanation": "此敘述錯誤，法規並不完全禁止或另有例外。",
    "mnemonic": "⚠️ 法規允許或有例外"
  },
  {
    "id": "TL187",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車在同一車道行駛時,前車如須減速暫停,駕駛人應預先顯示燈光或手勢告知後車。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL188",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車在中途發生故障,無法移置於不妨礙交通處所時,如在市區道路,閃亮左右方或左方之方向燈即可,無需設置車輛故障標誌。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL189",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人拒絕接受酒精測試之檢定,處新臺幣18萬元罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL190",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人於行駛道路時,使用手持式行動電話進行撥接或通話,處新臺幣3000元罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL191",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車未依規定裝置車頂燈者,處汽車所有人新臺幣900元以上1,800元以下罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL192",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車在前、後兩邊玻璃門上黏貼不透明反光紙者,處汽車所有人新臺幣900元以上1,800元以下罰鍰。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL193",
    "category": "交通法規",
    "type": "truefalse",
    "question": "聞消防車、救護車、警備車之警號，不立即避讓者，處新臺幣3,600元罰鍰，並吊銷駕駛執照。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL194",
    "category": "交通法規",
    "type": "truefalse",
    "question": "最近3年內曾依道路交通管理處罰條例受違規記點者,不准申辦個人經營計程客運業。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL195",
    "category": "交通法規",
    "type": "truefalse",
    "question": "撞傷正執行交通勤務中之警察者,吊扣駕駛執照6個月。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL196",
    "category": "交通法規",
    "type": "truefalse",
    "question": "駕車行近行人穿越道,有行人穿越時,不暫停讓行人先行通過者,處新臺幣600元以上1,800元以下罰鍰。",
    "answer": false,
    "explanation": "罰則內容與法條規定不符。",
    "mnemonic": "💸 金額或對象錯誤"
  },
  {
    "id": "TL197",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人駕駛汽車肇事致人受傷或死亡,應即採取救護或其他必要措施,並向警察機關報告,不得駛離;逃逸者吊銷駕駛執照。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL198",
    "category": "交通法規",
    "type": "truefalse",
    "question": "車輛駕駛人行經鐵路平交道,遮斷器已開始放下,或警鈴已響、閃光號誌已顯示,仍強行闖越者,因而肇事者,吊銷其駕駛執照。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL199",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人越區載客營業,依公路法由公路監理機關單位處新臺幣9,000元以上9萬元以下罰鍰,並得按其情節吊扣牌照1至3個月。",
    "answer": true,
    "explanation": "此罰則金額依法條規定無誤。",
    "mnemonic": "💰 罰則正確"
  },
  {
    "id": "TL200",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車辦理執業登記前,應接受執業相關法令及執業地之地理環境、道路狀況測驗,測驗成績以滿60分為及格。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL201",
    "category": "交通法規",
    "type": "truefalse",
    "question": "聞消防車、救護車、警備車、工程救險車之警號時,應在原車道慢速行駛。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL202",
    "category": "交通法規",
    "type": "truefalse",
    "question": "依道路交通安全規則規定,考領職業駕駛執照須年滿20歲、最高不得超過65歲。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL203",
    "category": "交通法規",
    "type": "truefalse",
    "question": "在市區交通頻繁處,汽車在同一方向行駛時,前車與後車應保持二車以上之距離。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL204",
    "category": "交通法規",
    "type": "truefalse",
    "question": "行駛高速公路時,如發生緊急情況無法繼續行駛時,應滑離車道,在路肩上停車待援。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL205",
    "category": "交通法規",
    "type": "truefalse",
    "question": "在高速公路最高速限每小時90公里以上之路段,行駛速率低於每小時80公里之小型較慢速車輛,應行駛於外側車道。但得暫時利用緊鄰外側車道之車道超越前車。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL206",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車行駛高速公路及快速公路前，應妥為檢查車輛，在行駛途中不得有下列情形：四輪以上汽車的輪胎胎面磨損至中華民國國家標準CNS1431汽車用外胎（輪胎）標準或CNS4959卡客車用翻修輪胎標準所訂之任一胎面磨耗指示點。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL207",
    "category": "交通法規",
    "type": "truefalse",
    "question": "小型車行駛高速公路之車輛與前車應保持足夠安全距離,車速每小時60公里時保持30公尺以上距離,車速每小時90公里應保持45公尺以上距離。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL208",
    "category": "交通法規",
    "type": "truefalse",
    "question": "因隧道內車道壅塞,可變換至較少車輛之車道行駛,以紓解車流量。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL209",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車在隧道內遇事故時,儘可能將車輛停放於路邊設置之緊急停車彎,並開啟危險警告燈。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL210",
    "category": "交通法規",
    "type": "truefalse",
    "question": "行經長隧道,當交通壅塞或發生緊急事故時,應利用車行聯絡隧道逕行迴車,趕快駛離現場。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL211",
    "category": "交通法規",
    "type": "truefalse",
    "question": "交通案件之處罰其刑事責任部分,仍適用刑事法律有關規定處理之。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL212",
    "category": "交通法規",
    "type": "truefalse",
    "question": "發生道路交通事故但無人傷亡且車輛尚能行駛,或有人受傷且當事人均同意移置車輛時,不須先標繪車輛位置及現場痕跡證據,即可將車輛移置不妨礙交通之處所。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL213",
    "category": "交通法規",
    "type": "truefalse",
    "question": "發生道路交通事故其地點在高速公路時,應於距離事故地點後方100公尺處豎立車輛故障標誌或其他明顯警告設施。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL214",
    "category": "交通法規",
    "type": "truefalse",
    "question": "發生道路交通事故其地點在最高速限50公里以下之路段,應於事故地點後方50公尺處,豎立車輛故障標誌或其他明顯警告設施。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL215",
    "category": "交通法規",
    "type": "truefalse",
    "question": "道路交通事故案件當事人或利害關係人,於發生事故時不得申請提供道路交通事故當事人登記聯單。",
    "answer": false,
    "explanation": "此敘述錯誤，法規並不完全禁止或另有例外。",
    "mnemonic": "⚠️ 法規允許或有例外"
  },
  {
    "id": "TL216",
    "category": "交通法規",
    "type": "truefalse",
    "question": "道路交通事故資料之閱覽應於警察機關之辦公處所為之,不得攜出或塗改增刪;警察機關得以複印或備份方式提供現場照片。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL217",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車行駛高速公路或快速公路,內側車道為超車道,但小型車於不堵塞行車之狀況下,得以該路段容許之最高速限行駛於內側車道。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL218",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車行駛高速公路或快速公路在行駛途中,除遇特殊狀況必須減速外,不得驟然減速或在車道中臨時停車或停車。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL219",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車在行駛途中,不得驟然或任意變換車道,如欲超越前車或變換車道時,應先顯示方向燈告知前後車輛,並保持安全距離及間隔,方得超越或變換車道。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL220",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車行駛高速公路及快速公路,遇有濃霧、濃煙、強風、大雨等特殊狀況嚴重影響行車安全時,得在路肩暫停,並應顯示危險警告燈,視線清晰時,應即恢復行駛。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL221",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車行駛交通阻塞之路段,除應遵守交通勤務警察指揮外,駕駛人不得以任何理由將車輛暫停或停駐路肩,以免阻礙消防車、警備車、救護車,工程車及救濟車進入現場清理或急救。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL222",
    "category": "交通法規",
    "type": "truefalse",
    "question": "為維護高速公路或快速公路交通安全與暢通,高速公路及快速公路管理機關或警察機關於必要時,得發布命令,指定時段於高速公路及快速公路特定匝道或路段之車道、路肩,禁止、限制或開放車輛通行。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL223",
    "category": "交通法規",
    "type": "truefalse",
    "question": "分向限制線用以劃分路面成雙向車道,禁止車輛跨越行駛,並不得迴轉。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL224",
    "category": "交通法規",
    "type": "truefalse",
    "question": "分向限制線,為雙黃實線,線寬及間隔均為10公分。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL225",
    "category": "交通法規",
    "type": "truefalse",
    "question": "禁止變換車道線,為雙白實線,雙邊禁止變換。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL226",
    "category": "交通法規",
    "type": "truefalse",
    "question": "禁止臨時停車線,本標線禁止時間為全日24小時,如有縮短之必要時,應以標誌及附牌標示之。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL227",
    "category": "交通法規",
    "type": "truefalse",
    "question": "讓路線,用以警告車輛駕駛人前有幹道應減速慢行,或停車讓幹道車先行。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL228",
    "category": "交通法規",
    "type": "truefalse",
    "question": "「停」標字,用以指示車輛至此必須停車再開。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL229",
    "category": "交通法規",
    "type": "truefalse",
    "question": "開車的人無駕駛道德,是自己的不幸,也是別人的不幸。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL230",
    "category": "交通法規",
    "type": "truefalse",
    "question": "兩個乘客上車後從竊竊私語中發現他們是販賣毒品的人,我們為了為國除害,一定要設法向警察機關報案不使他們逃走。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL231",
    "category": "交通法規",
    "type": "truefalse",
    "question": "閃光黃燈表示「停車再開」,車輛應減速慢行,注意安全,小心通過。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL232",
    "category": "交通法規",
    "type": "truefalse",
    "question": "閃光紅燈表示「警告」,車輛應減速接近,先停止於交岔路口前,讓幹道車優先通行後認為安全時,方得續行。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL233",
    "category": "交通法規",
    "type": "truefalse",
    "question": "車種專用車道標線,用以指示僅限於某車種行駛之專用車道,其他車種及行人不得進入。本標線由白色菱形劃設之。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL234",
    "category": "交通法規",
    "type": "truefalse",
    "question": "路旁障礙物體線,用以表示路旁之障礙物體,促使車輛駕駛人提高警覺。本標線為黃黑相間斜紋線,但護欄、緣石及行道樹得標繪白色。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL235",
    "category": "交通法規",
    "type": "truefalse",
    "question": "禁止停車線,本標線禁止時間為每日上午8時至晚間7時。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL236",
    "category": "交通法規",
    "type": "truefalse",
    "question": "禁止臨時停車線,本標線禁止時間為每日上午5時至晚間7時。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL237",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人於領得合格成績單6個月內檢附合格成績單及執業事實證明文件,向同一營業區任一警察局辦妥執業登記。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL238",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人未按指定日期參加測驗、執業前講習者,應重新申請辦理執業登記。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL239",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人受僱情形如有異動,應於7日內向原發證警察機關申報。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL240",
    "category": "交通法規",
    "type": "truefalse",
    "question": "逾越執業登記證年度查驗期限6個月以上仍未辦理者,應廢止執業登記並追繳登記證,且1年內不得重新辦理執業登記。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL241",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人因不依規定期限，辦理執業登記事項之異動申報，或參加年度查驗者經依規定廢止執業登記者，未滿1年不得再行辦理執業登記。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL242",
    "category": "交通法規",
    "type": "truefalse",
    "question": "已領有個人經營計程車客運業營業執照者,不得申請加入計程車運輸合作社。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL243",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人有正當理由未能於期限內辦理執業登記證及其副證之查驗或換發者，得於原因消滅後一個月內，檢附相關證明文件，向原發證之警察局申請補辦查驗或換發。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL244",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人新領或補發、換發執業登記證及其副證,或辦理執業登記事項異動後,距年度查驗期間未滿半年者,得於隔年再行辦理查驗。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL245",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人執業登記證遺失、毀損或滅失時,應即檢具相關證明文件申請補發或換發,副證則不必。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL246",
    "category": "交通法規",
    "type": "truefalse",
    "question": "因故未能依指定日期參加執業前講習者,得於原定講習日期前,向原申請之警察局申請延期,並以1次為限,期間不得超過6個月。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL247",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人,未依規定期限辦理執業登記事項之異動申報,逾期3個月以上仍不辦理者,將廢止執業登記。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL248",
    "category": "交通法規",
    "type": "truefalse",
    "question": "擅自破壞計費表鉛封並私自變更定程使用,將觸犯刑法偽造變更度量衡定程罪。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL249",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人停止執業時,應繳回執業登記證及其副證,並自繳回之日起保留其執業資格2年。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL250",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人之職業駕駛執照已吊銷或註銷時,由原發證之警察局廢止其執業登記,並收繳執業登記證及其副證。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL251",
    "category": "交通法規",
    "type": "truefalse",
    "question": "直轄市、縣(市)警察局得於換發執業登記證時一併辦理計程車駕駛人在職講習。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL252",
    "category": "交通法規",
    "type": "truefalse",
    "question": "僱用或解僱駕駛人,計程車車行不用向核發計程車駕駛人執業登記證之警察機關辦理申報。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL253",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車客運業由其駕駛人自備車輛參與經營者,應與駕駛人就有關權利義務事項訂定公平合理之書面契約,各執乙份,彼此遵循。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL254",
    "category": "交通法規",
    "type": "truefalse",
    "question": "個人經營計程車客運業者,持有大型車職業駕駛執照,必須換領小型車職業駕駛執照。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL255",
    "category": "交通法規",
    "type": "truefalse",
    "question": "已考取執業登記證尚未領證者,可申請加入計程車運輸合作社為社員。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL256",
    "category": "交通法規",
    "type": "truefalse",
    "question": "犯妨害自由罪,受有期徒刑之執行完畢,滿5年者,就可以申辦個人經營計程車客運業登記。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL257",
    "category": "交通法規",
    "type": "truefalse",
    "question": "最近3年內曾依道路交通管理處罰條例受吊扣駕駛執照處分者,不准申辦個人經營計程車客運業登記。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL258",
    "category": "交通法規",
    "type": "truefalse",
    "question": "個人經營計程車客運業者,如因疾病或其他重要事故,本人不能駕駛營業,經報請當地公路監理機關核准後,可以僱用其他人臨時替代。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL259",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車運輸合作社社員,如因疾病或其他重要事故,可以僱用他人或將車輛交予他人駕駛營業。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL260",
    "category": "交通法規",
    "type": "truefalse",
    "question": "已領有個人經營計程車客運業營業執照者,不得再申請加入計程車運輸合作社。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL261",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車輕微肇事時,無人受傷且車輛尚能行駛,為了等警方處理及保持現場,不可將車輛移置路邊。",
    "answer": false,
    "explanation": "此敘述錯誤，法規並不完全禁止或另有例外。",
    "mnemonic": "⚠️ 法規允許或有例外"
  },
  {
    "id": "TL262",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車駕駛人欲加入計程車運輸合作社,如持有大型車職業駕駛執照者,須換領小型車職業駕駛執照後始得申請入社。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL263",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車客運業由其駕駛人自備車輛參與經營者,應與駕駛人就有關權利義務事項訂定公平合理之書面契約,並由公路監理主管機關認證。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL264",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車牌照應依照縣、市人口及使用道路面積成長比例發放。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL265",
    "category": "交通法規",
    "type": "truefalse",
    "question": "領有殘障手冊之計程車駕駛人申請個人經營計程車客運業,不受連續持有有效之計程車駕駛人執業登記證6年以上之限制。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL266",
    "category": "交通法規",
    "type": "truefalse",
    "question": "個人經營計程車客運業者之車輛,因擅自轉讓其他個人或公司行號,經撤銷其汽車運輸業營業執照及吊銷其營業車輛牌照者,處吊銷其計程車駕駛人執業登記證,且5年內不得申辦。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL267",
    "category": "交通法規",
    "type": "truefalse",
    "question": "個人經營計程車客運業者之車輛,未事先依規定核准僱用或交予他人駕駛,經撤銷其汽車運輸業營業執照及吊銷其營業車輛牌照者,處吊銷其計程車駕駛人執業登記證,且5年內不得申辦。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL269",
    "category": "交通法規",
    "type": "truefalse",
    "question": "機場排班計程車依規定於排班計程車指定上客處載客者,客運運價除依規定費率計收外,得視各機場所在地之運程狀況另加收停留服務費。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL270",
    "category": "交通法規",
    "type": "truefalse",
    "question": "機場巡迴計程車,得視各機場所在地之運程狀況另加收停留服務費。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL271",
    "category": "交通法規",
    "type": "truefalse",
    "question": "一般計程車駕駛人,得駕車進入航空站停車場後向勤務警察說明事由,並填寫接送親屬登記表經當場審核符合規定後於機場門口接送親屬。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL272",
    "category": "交通法規",
    "type": "truefalse",
    "question": "執業登記證之置放位置,已裝有安全氣囊或其他汽車原廠所附之安全設備者,應另擇儀表板上其他明顯位置置放。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL274",
    "category": "交通法規",
    "type": "truefalse",
    "question": "更改姓名可於辦理執業登記證時一併辦理,不受異動辦理期限為15日之限制。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL275",
    "category": "交通法規",
    "type": "truefalse",
    "question": "個人計程車客運業之輪替或臨時替代駕駛,係屬執業登記執業事實之一。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL276",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車之車架、車身、頭燈等設備或使用性質、顏色等可以變更,但應向公路監理機關辦理異動登記。",
    "answer": true,
    "explanation": "依道路交通管理處罰條例，此敘述正確。",
    "mnemonic": "✅ 正確敘述"
  },
  {
    "id": "TL277",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車的引擎設備(指引擎之機械或渦輪增壓系統、氮氣導入裝置設備)不可以變更。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL278",
    "category": "交通法規",
    "type": "truefalse",
    "question": "計程車設置車頂廣告看板架者,不需要向監理單位申請檢驗與異動登記。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL279",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車駕駛人行近多車道之圓環,外側車道之車輛先行。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL280",
    "category": "交通法規",
    "type": "truefalse",
    "question": "車輛行至無號誌或號誌故障而無交通警察指揮之交岔路口,不分幹線道支線道時,右方應讓左方車先行。",
    "answer": false,
    "explanation": "此敘述與法規不符。",
    "mnemonic": "❌ 錯誤敘述"
  },
  {
    "id": "TL281",
    "category": "交通法規",
    "type": "truefalse",
    "question": "行駛於長隧道內若發生火災時,應熄火停車,所有人員攜帶貴重物品下車,鑰匙留置車內,並不得上鎖,以便搶救人員移置車輛。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL282",
    "category": "交通法規",
    "type": "truefalse",
    "question": "在設有分隔島劃分快慢車道之道路,在分隔島右側行駛之車輛,原則上不得左轉。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL283",
    "category": "交通法規",
    "type": "truefalse",
    "question": "在設有分隔島劃分快慢車道之道路,在快車道行駛之車輛,不得右轉。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TL284",
    "category": "交通法規",
    "type": "truefalse",
    "question": "汽車在彎道、狹路或交通頻繁處,不得倒車。",
    "answer": true,
    "explanation": "此為法規正確敘述，該行為確實被禁止。",
    "mnemonic": "⛔ 看到「不得/不可/禁止」且答案為「是」"
  },
  {
    "id": "TM1",
    "category": "交通法規",
    "type": "multiple",
    "question": "下列敘述何者正確?",
    "options": [
      "行車遇「停」標誌應減速慢行",
      "行車至路口遇閃紅燈號誌應暫停再開",
      "行車至路口遇閃紅燈號誌應暫減速慢行。下列敘述何者錯誤?"
    ],
    "answer": 1,
    "explanation": "正確答案：行車至路口遇閃紅燈號誌應暫停再開",
    "mnemonic": "✅ 正確：行車至路口遇閃紅燈號誌應暫停再開"
  },
  {
    "id": "TM4",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人未將執業登記證置於儀錶板上右側之插座內,處新臺幣",
    "options": [
      "900元",
      "1,500元",
      "3,600元 罰鍰。"
    ],
    "answer": 1,
    "explanation": "正確答案：1,500元",
    "mnemonic": "✅ 正確：1,500元"
  },
  {
    "id": "TM5",
    "category": "交通法規",
    "type": "multiple",
    "question": "交岔路口多少公尺內不得臨時停車",
    "options": [
      "10公尺",
      "15公尺",
      "20公尺。"
    ],
    "answer": 0,
    "explanation": "正確答案：10公尺",
    "mnemonic": "📏 距離：10公尺"
  },
  {
    "id": "TM6",
    "category": "交通法規",
    "type": "multiple",
    "question": "在那種情況下,可在橋上或隧道內會車",
    "options": [
      "車輛擁塞時",
      "橋或隧道的寬度與載重限度能容納兩車交會時",
      "車輛較少時。"
    ],
    "answer": 1,
    "explanation": "正確答案：橋或隧道的寬度與載重限度能容納兩車交會時",
    "mnemonic": "✅ 正確：橋或隧道的寬度與載重限度能容納兩車交會時"
  },
  {
    "id": "TM7",
    "category": "交通法規",
    "type": "multiple",
    "question": "在無遮斷器或警鈴及閃光號誌設備之鐵路平交道前,3至6公尺處設有「停」字標誌時,應在停車線或標誌外",
    "options": [
      "把車停住看、聽兩方確無火車駛來方可通過",
      "無火車駛來時,不必停車",
      "為爭取時間,馬上通過。"
    ],
    "answer": 0,
    "explanation": "正確答案：把車停住看、聽兩方確無火車駛來方可通過",
    "mnemonic": "📏 距離：把車停住看、聽兩方確無火車駛來方可通過"
  },
  {
    "id": "TM8",
    "category": "交通法規",
    "type": "multiple",
    "question": "在非單行道且未劃分快慢車道之道路行車,應靠",
    "options": [
      "左邊行駛",
      "右邊行駛",
      "中間行駛。"
    ],
    "answer": 1,
    "explanation": "正確答案：右邊行駛",
    "mnemonic": "✅ 正確：右邊行駛"
  },
  {
    "id": "TM9",
    "category": "交通法規",
    "type": "multiple",
    "question": "在峻狹坡道路會車時,應該",
    "options": [
      "下坡車讓上坡車先行",
      "上坡車讓下坡車先行",
      "視車輛數決定。"
    ],
    "answer": 0,
    "explanation": "正確答案：下坡車讓上坡車先行",
    "mnemonic": "✅ 正確：下坡車讓上坡車先行"
  },
  {
    "id": "TM10",
    "category": "交通法規",
    "type": "multiple",
    "question": "在狹路與他車交會時應",
    "options": [
      "搶先前進迫使對方讓路",
      "預先估計有足夠位置盡量靠邊停讓他車先行",
      "鳴喇叭要求對方避讓。"
    ],
    "answer": 1,
    "explanation": "正確答案：預先估計有足夠位置盡量靠邊停讓他車先行",
    "mnemonic": "✅ 正確：預先估計有足夠位置盡量靠邊停讓他車先行"
  },
  {
    "id": "TM11",
    "category": "交通法規",
    "type": "multiple",
    "question": "於進出高速公路之單車道匝道及加減速車道駕駛車輛時",
    "options": [
      "可以超車",
      "不可以超車",
      "可以併行行駛。"
    ],
    "answer": 1,
    "explanation": "正確答案：不可以超車",
    "mnemonic": "✅ 正確：不可以超車"
  },
  {
    "id": "TM12",
    "category": "交通法規",
    "type": "multiple",
    "question": "在劃有行車分向線黃色虛線路段",
    "options": [
      "不得超車",
      "不得駛入來車之車道",
      "超車時得駛越。"
    ],
    "answer": 2,
    "explanation": "正確答案：超車時得駛越。",
    "mnemonic": "📍 記路段：超車時得駛越。"
  },
  {
    "id": "TM13",
    "category": "交通法規",
    "type": "multiple",
    "question": "在辦理計程車執業登記事項時,須具有「執業事實」係指",
    "options": [
      "受僱於計程車客運業者或加入合作社者",
      "自備車輛參與計程車客運業經營者",
      "以上皆是。"
    ],
    "answer": 2,
    "explanation": "正確答案：以上皆是。",
    "mnemonic": "✅ 正確：以上皆是。"
  },
  {
    "id": "TM14",
    "category": "交通法規",
    "type": "multiple",
    "question": "自80年起計程車新領牌照或汰舊換新時,車身顏色應符合臺灣區塗料油漆公會塗料色卡什麼編號顏色",
    "options": [
      "1之18號純黃",
      "1之18號純綠",
      "1之18號純紅"
    ],
    "answer": 0,
    "explanation": "正確答案：1之18號純黃",
    "mnemonic": "✅ 正確：1之18號純黃"
  },
  {
    "id": "TM15",
    "category": "交通法規",
    "type": "multiple",
    "question": "自營計程車未經核准轉讓其他個人或公司行號",
    "options": [
      "吊銷牌照",
      "廢止執業登記",
      "以上兩者均是,並於5年內不得重行申辦。"
    ],
    "answer": 0,
    "explanation": "正確答案：吊銷牌照",
    "mnemonic": "✅ 正確：吊銷牌照"
  },
  {
    "id": "TM16",
    "category": "交通法規",
    "type": "multiple",
    "question": "在彎道、隧道、鐵路平交道等處",
    "options": [
      "可以迴車",
      "減速至5公里以下就可以迴車",
      "不可以迴車。"
    ],
    "answer": 2,
    "explanation": "正確答案：不可以迴車。",
    "mnemonic": "✅ 正確：不可以迴車。"
  },
  {
    "id": "TM17",
    "category": "交通法規",
    "type": "multiple",
    "question": "有關車輛優先通行權之規定,何者不正確",
    "options": [
      "轉彎車應讓直行車先行",
      "在多車道圓環,左方車輛應讓右方車輛先行",
      "在坡路交會時,下坡車應讓上坡車先行。"
    ],
    "answer": 1,
    "explanation": "正確答案：在多車道圓環,左方車輛應讓右方車輛先行",
    "mnemonic": "✅ 正確：在多車道圓環,左方車輛應讓右方車輛先行"
  },
  {
    "id": "TM18",
    "category": "交通法規",
    "type": "multiple",
    "question": "領有執業登記證之計程車駕駛人受僱車行如有異動,應於",
    "options": [
      "15日",
      "20日",
      "25日內向警察機關申報。"
    ],
    "answer": 0,
    "explanation": "正確答案：15日",
    "mnemonic": "✅ 正確：15日"
  },
  {
    "id": "TM19",
    "category": "交通法規",
    "type": "multiple",
    "question": "自營計程車需僱用他人替代,其受僱人須報請當地",
    "options": [
      "警察機關",
      "公路監理機關",
      "駕駛員職業工會核准後方得替代駕駛營業。"
    ],
    "answer": 1,
    "explanation": "正確答案：公路監理機關",
    "mnemonic": "✅ 正確：公路監理機關"
  },
  {
    "id": "TM20",
    "category": "交通法規",
    "type": "multiple",
    "question": "行車中,駕駛人看到鐵路平交道標誌或標線後,應即將速度減低至時速",
    "options": [
      "15公里以下",
      "20公里以下",
      "25公里以下。"
    ],
    "answer": 0,
    "explanation": "正確答案：15公里以下",
    "mnemonic": "✅ 正確：15公里以下"
  },
  {
    "id": "TM21",
    "category": "交通法規",
    "type": "multiple",
    "question": "行車至交岔路口遇黃燈時,若尚未越過停止線,應",
    "options": [
      "加速通過",
      "減速慢行停在停止線前",
      "按鳴喇叭,快速通過。"
    ],
    "answer": 1,
    "explanation": "正確答案：減速慢行停在停止線前",
    "mnemonic": "✅ 正確：減速慢行停在停止線前"
  },
  {
    "id": "TM22",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車行至雙車道交岔路口欲轉彎時,應距交岔路口多少公尺開方向燈",
    "options": [
      "10公尺",
      "20公尺",
      "30公尺。"
    ],
    "answer": 2,
    "explanation": "正確答案：30公尺。",
    "mnemonic": "📏 距離：30公尺。"
  },
  {
    "id": "TM23",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車行近工廠、學校、醫院、娛樂場等公共場所出入口時,應該",
    "options": [
      "減速慢行,作隨時停車之準備",
      "加速通過以免人車擁塞",
      "多按喇叭,使行人注意。"
    ],
    "answer": 0,
    "explanation": "正確答案：減速慢行,作隨時停車之準備",
    "mnemonic": "✅ 正確：減速慢行,作隨時停車之準備"
  },
  {
    "id": "TM24",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車行近行人穿越道前,應該",
    "options": [
      "減速慢行,遇有行人穿越時,應暫停讓行人優先通過",
      "依號誌指示或交通警察之指揮通過",
      "按鳴喇叭加速通過。"
    ],
    "answer": 0,
    "explanation": "正確答案：減速慢行,遇有行人穿越時,應暫停讓行人優先通過",
    "mnemonic": "✅ 正確：減速慢行,遇有行人穿越時,應暫停讓行人優先通過"
  },
  {
    "id": "TM25",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車油箱加油時",
    "options": [
      "引擎必須先熄火",
      "可不必熄火",
      "視各人習慣而定。"
    ],
    "answer": 0,
    "explanation": "正確答案：引擎必須先熄火",
    "mnemonic": "✅ 正確：引擎必須先熄火"
  },
  {
    "id": "TM26",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車按鳴喇叭時,每次",
    "options": [
      "不得超過2秒",
      "不得超過1秒",
      "不得超過半秒。"
    ],
    "answer": 2,
    "explanation": "正確答案：不得超過半秒。",
    "mnemonic": "✅ 正確：不得超過半秒。"
  },
  {
    "id": "TM27",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車違規停車,超過幾小時後,可連續舉發",
    "options": [
      "半小時",
      "1小時",
      "2小時。"
    ],
    "answer": 2,
    "explanation": "正確答案：2小時。",
    "mnemonic": "✅ 正確：2小時。"
  },
  {
    "id": "TM28",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駛至鐵路平交前,如前面尚有車輛時,應俟前車駛離鐵路平交道多少公尺始得通過?",
    "options": [
      "5公尺",
      "適當距離而後車能安全通過後",
      "15公尺。"
    ],
    "answer": 1,
    "explanation": "正確答案：適當距離而後車能安全通過後",
    "mnemonic": "📏 距離：適當距離而後車能安全通過後"
  },
  {
    "id": "TM29",
    "category": "交通法規",
    "type": "multiple",
    "question": "於鐵路、公路車站或其他交通頻繁處所,違規攬客營運,妨害交通秩序者處新臺幣",
    "options": [
      "1,500元以上至3,600元以下",
      "1,200元以上至1,800元以下",
      "1,500元以上至3,000元以下 罰鍰。"
    ],
    "answer": 2,
    "explanation": "正確答案：1,500元以上至3,000元以下 罰鍰。",
    "mnemonic": "✅ 正確：1,500元以上至3,000元以下 罰鍰。"
  },
  {
    "id": "TM30",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人,無正當理由,不依規定接受道路交通安全講習者,處新臺幣",
    "options": [
      "900元",
      "1,800元",
      "3,600元  罰鍰。"
    ],
    "answer": 1,
    "explanation": "正確答案：1,800元",
    "mnemonic": "✅ 正確：1,800元"
  },
  {
    "id": "TM31",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人,駕駛汽車肇事,無人受傷或死亡而未依規定處置者,處新臺幣",
    "options": [
      "3,000以上6,000以下元",
      "1,000以上3,000以下",
      "6,000以上9,000以下 罰鍰。"
    ],
    "answer": 1,
    "explanation": "正確答案：1,000以上3,000以下",
    "mnemonic": "✅ 正確：1,000以上3,000以下"
  },
  {
    "id": "TM32",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人以從事計程車駕駛人為業者,應於執業前向執業所在地",
    "options": [
      "監理機關",
      "警察機關",
      "公路主管機關  申辦執業登記。"
    ],
    "answer": 1,
    "explanation": "正確答案：警察機關",
    "mnemonic": "✅ 正確：警察機關"
  },
  {
    "id": "TM33",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人在設有左、右轉彎專用車道之交岔路口,直行車佔用最內側或最外側車道者,處新臺幣",
    "options": [
      "300元以上900元以下",
      "600元以上1,200元以下",
      "600元以上1,800元以下 罰鍰。"
    ],
    "answer": 2,
    "explanation": "正確答案：600元以上1,800元以下 罰鍰。",
    "mnemonic": "✅ 正確：600元以上1,800元以下 罰鍰。"
  },
  {
    "id": "TM34",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人在轉彎或變換車道時，不注意來、往行人，或轉彎前未減速慢行者處新臺幣",
    "options": [
      "300元以上600元以下",
      "600元以上1,200元以下",
      "600元以上1,800百元以下 罰鍰。"
    ],
    "answer": 2,
    "explanation": "正確答案：600元以上1,800百元以下 罰鍰。",
    "mnemonic": "✅ 正確：600元以上1,800百元以下 罰鍰。"
  },
  {
    "id": "TM35",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人飲酒後,其吐氣所含酒精成分超過每公升",
    "options": [
      "0.05",
      "0.1",
      "0.2 毫克以上者駕車者,將依道路交通管理處罰條例第35條處罰。"
    ],
    "answer": 2,
    "explanation": "正確答案：0.2 毫克以上者駕車者,將依道路交通管理處罰條例第35條處罰。",
    "mnemonic": "✅ 正確：0.2 毫克以上者駕車者,將依道路交通管理處罰條例第35條處罰。"
  },
  {
    "id": "TM37",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人於路邊劃有停放車輛線之處所停車營業,應處新臺幣",
    "options": [
      "300元以上至600元以下",
      "600元以上至1,200元以下",
      "600元以上至1,500元以下 罰鍰。"
    ],
    "answer": 1,
    "explanation": "正確答案：600元以上至1,200元以下",
    "mnemonic": "✅ 正確：600元以上至1,200元以下"
  },
  {
    "id": "TM38",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人參加執業登記測驗及格,並經講習合格,應自講習合格之日起",
    "options": [
      "6個月",
      "8個月",
      "12個月 內辦妥執業登記。"
    ],
    "answer": 0,
    "explanation": "正確答案：6個月",
    "mnemonic": "✅ 正確：6個月"
  },
  {
    "id": "TM39",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人駕車",
    "options": [
      "連續駕駛不可超過6小時",
      "連續駕駛不可超過8小時",
      "法規沒限制連續駕駛時數。"
    ],
    "answer": 1,
    "explanation": "正確答案：連續駕駛不可超過8小時",
    "mnemonic": "✅ 正確：連續駕駛不可超過8小時"
  },
  {
    "id": "TM40",
    "category": "交通法規",
    "type": "multiple",
    "question": "車輛於高速公路故障時,應在故障車輛後方多少距離設置故障標誌?",
    "options": [
      "10公尺至30公尺",
      "30公尺至100公尺",
      "50公尺至100公尺。"
    ],
    "answer": 2,
    "explanation": "正確答案：50公尺至100公尺。",
    "mnemonic": "✅ 正確：50公尺至100公尺。"
  },
  {
    "id": "TM41",
    "category": "交通法規",
    "type": "multiple",
    "question": "車齡多少年以上之營業車,每年需檢驗2次?",
    "options": [
      "3年",
      "4年",
      "5年。"
    ],
    "answer": 2,
    "explanation": "正確答案：5年。",
    "mnemonic": "✅ 正確：5年。"
  },
  {
    "id": "TM42",
    "category": "交通法規",
    "type": "multiple",
    "question": "於身心障礙專用停車位違規停車者處新臺幣",
    "options": [
      "500元",
      "1,200元",
      "1,500元 罰鍰。"
    ],
    "answer": 1,
    "explanation": "正確答案：1,200元",
    "mnemonic": "✅ 正確：1,200元"
  },
  {
    "id": "TM43",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車如超越營業區營業依公路法處罰鍰外,並可扣其車輛牌照",
    "options": [
      "1至3個月",
      "3至6個月",
      "6至9個月。"
    ],
    "answer": 0,
    "explanation": "正確答案：1至3個月",
    "mnemonic": "💰 記罰鍰金額：1至3個月"
  },
  {
    "id": "TM44",
    "category": "交通法規",
    "type": "multiple",
    "question": "左列那些路段禁止迴車",
    "options": [
      "設有禁止左轉標誌之路段",
      "劃設有分向限制線(雙黃線)之路段",
      "以上皆是。"
    ],
    "answer": 2,
    "explanation": "正確答案：以上皆是。",
    "mnemonic": "📍 記路段：以上皆是。"
  },
  {
    "id": "TM45",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車計費表之檢定合格有效期間為",
    "options": [
      "1年",
      "2年",
      "3年。"
    ],
    "answer": 1,
    "explanation": "正確答案：2年",
    "mnemonic": "✅ 正確：2年"
  },
  {
    "id": "TM46",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車執業登記證多久查驗一次?",
    "options": [
      "1年",
      "2年",
      "3年。"
    ],
    "answer": 0,
    "explanation": "正確答案：1年",
    "mnemonic": "✅ 正確：1年"
  },
  {
    "id": "TM47",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人停靠招呼站時",
    "options": [
      "可離開座位攬客",
      "不得離開座位攬客",
      "沒有規定。"
    ],
    "answer": 1,
    "explanation": "正確答案：不得離開座位攬客",
    "mnemonic": "✅ 正確：不得離開座位攬客"
  },
  {
    "id": "TM48",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人駕駛計程車肇事,無人受傷或死亡且車輛尚能行駛,而不儘速將車輛位置標繪移置路邊,致妨礙交通者,處新臺幣",
    "options": [
      "600元以上1,800元以下",
      "1,200元以上2,400元以下",
      "1,500元以上3,000元以下 罰鍰。"
    ],
    "answer": 0,
    "explanation": "正確答案：600元以上1,800元以下",
    "mnemonic": "✅ 正確：600元以上1,800元以下"
  },
  {
    "id": "TM49",
    "category": "交通法規",
    "type": "multiple",
    "question": "個人經營計程車客運業者未依規定擅自轉讓他人駕駛,經撤銷其營業執照及計程車執業登記者",
    "options": [
      "4年內",
      "5年內",
      "6年內 不得再申辦。"
    ],
    "answer": 1,
    "explanation": "正確答案：5年內",
    "mnemonic": "✅ 正確：5年內"
  },
  {
    "id": "TM50",
    "category": "交通法規",
    "type": "multiple",
    "question": "個人經營計程車客運業者或加入計程車運輸合作社社員者,經監理機關核准由配偶、同戶直系親屬或僱用他人替代駕駛營業者,應於開始執業幾日前檢具監理機關核准文件,向其主事務所所在地警察局辦理申報?",
    "options": [
      "7日",
      "15日",
      "3個月。"
    ],
    "answer": 1,
    "explanation": "正確答案：15日",
    "mnemonic": "✅ 正確：15日"
  },
  {
    "id": "TM51",
    "category": "交通法規",
    "type": "multiple",
    "question": "高速公路上,停放車道路肩之故障車輛,不得超過",
    "options": [
      "1小時",
      "6小時",
      "12小時。"
    ],
    "answer": 0,
    "explanation": "正確答案：1小時",
    "mnemonic": "✅ 正確：1小時"
  },
  {
    "id": "TM52",
    "category": "交通法規",
    "type": "multiple",
    "question": "高速公路或快速公路內車道為超車道,超車後如有安全距離未回原車道,致堵塞超車道行車者,處新臺幣",
    "options": [
      "3,000元以上6,000元以下",
      "3,600元以上9,000元以下",
      "6,000元以上1萬2,000元以下 罰鍰。"
    ],
    "answer": 2,
    "explanation": "正確答案：6,000元以上1萬2,000元以下 罰鍰。",
    "mnemonic": "✅ 正確：6,000元以上1萬2,000元以下 罰鍰。"
  },
  {
    "id": "TM53",
    "category": "交通法規",
    "type": "multiple",
    "question": "執業登記證查驗期間係以",
    "options": [
      "出生月份",
      "發證日期",
      "第1次領證日期 為基準。"
    ],
    "answer": 0,
    "explanation": "正確答案：出生月份",
    "mnemonic": "✅ 正確：出生月份"
  },
  {
    "id": "TM54",
    "category": "交通法規",
    "type": "multiple",
    "question": "執業登記證登記事項(執業事實、姓名、地址變更)等異動,應於",
    "options": [
      "10日內",
      "15日內",
      "20日內 ,向原發證警察機關辦理申報者,逾期者依法處罰,逾6個月以上者,廢止執業登記。"
    ],
    "answer": 1,
    "explanation": "正確答案：15日內",
    "mnemonic": "✅ 正確：15日內"
  },
  {
    "id": "TM55",
    "category": "交通法規",
    "type": "multiple",
    "question": "最近幾年內曾依道路交通管理處罰條例受違規記點者,不准申辦個人經營計程車客運業登記",
    "options": [
      "1年",
      "3年",
      "5年。"
    ],
    "answer": 1,
    "explanation": "正確答案：3年",
    "mnemonic": "✅ 正確：3年"
  },
  {
    "id": "TM56",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車執業登記測驗及格標準為",
    "options": [
      "60分",
      "70分",
      "80分。"
    ],
    "answer": 1,
    "explanation": "正確答案：70分",
    "mnemonic": "✅ 正確：70分"
  },
  {
    "id": "TM57",
    "category": "交通法規",
    "type": "multiple",
    "question": "聞消防車、救護車、警備車或工程救險車等之警號,不立即避讓者,處新臺幣",
    "options": [
      "1,800元",
      "2,400元",
      "3,600元 並吊銷駕駛執照。"
    ],
    "answer": 2,
    "explanation": "正確答案：3,600元 並吊銷駕駛執照。",
    "mnemonic": "✅ 正確：3,600元 並吊銷駕駛執照。"
  },
  {
    "id": "TM58",
    "category": "交通法規",
    "type": "multiple",
    "question": "駕駛人行經有燈光號誌管制之交叉路口闖紅燈者,應記違規點數",
    "options": [
      "3點",
      "2點",
      "1點。"
    ],
    "answer": 0,
    "explanation": "正確答案：3點",
    "mnemonic": "✅ 正確：3點"
  },
  {
    "id": "TM59",
    "category": "交通法規",
    "type": "multiple",
    "question": "駕駛人於高速公路行駛遇有濃霧、濃煙、大雨、強風能見度甚低時,車速應",
    "options": [
      "保持最低時速60公里",
      "低於40公里行駛或暫停路肩",
      "維持正常速度行車。"
    ],
    "answer": 1,
    "explanation": "正確答案：低於40公里行駛或暫停路肩",
    "mnemonic": "✅ 正確：低於40公里行駛或暫停路肩"
  },
  {
    "id": "TM60",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人不依規定辦理執業登記證年度查驗,逾期幾個月以上會受廢止執業登記處分",
    "options": [
      "3個月",
      "4個月",
      "6個月。"
    ],
    "answer": 2,
    "explanation": "正確答案：6個月。",
    "mnemonic": "✅ 正確：6個月。"
  },
  {
    "id": "TM61",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人未依規定按計費表收費,依下列何種法令處罰",
    "options": [
      "公路法",
      "道路交通管理處罰條例",
      "社會秩序維護法。"
    ],
    "answer": 0,
    "explanation": "正確答案：公路法",
    "mnemonic": "✅ 正確：公路法"
  },
  {
    "id": "TM62",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人未領取登記證,即行駕計程車營業,應處罰新臺幣",
    "options": [
      "600元以上1,200元以下",
      "1,500元以上3,600元以下",
      "1,500元以上6,000元以下 罰鍰。"
    ],
    "answer": 1,
    "explanation": "正確答案：1,500元以上3,600元以下",
    "mnemonic": "✅ 正確：1,500元以上3,600元以下"
  },
  {
    "id": "TM63",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人自領得執業登記證之翌年起，應於每年",
    "options": [
      "領證日",
      "出生月份",
      "受僱日,前後1個月內檢同國民身分證及職業駕駛執照，送原發證警察機關查驗。"
    ],
    "answer": 1,
    "explanation": "正確答案：出生月份",
    "mnemonic": "✅ 正確：出生月份"
  },
  {
    "id": "TM64",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人停止執業繳回執業登記證者,保留其執業資格",
    "options": [
      "1年",
      "2年",
      "3年  逾期應重新辦理執業登記。"
    ],
    "answer": 1,
    "explanation": "正確答案：2年",
    "mnemonic": "✅ 正確：2年"
  },
  {
    "id": "TM65",
    "category": "交通法規",
    "type": "multiple",
    "question": "未滿六十五歲之計程車駕駛人執業登記證,其有效期限為",
    "options": [
      "2年",
      "3年",
      "4年。"
    ],
    "answer": 1,
    "explanation": "正確答案：3年",
    "mnemonic": "✅ 正確：3年"
  },
  {
    "id": "TM66",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人,未向警察機關辦理執業登記,領取執業登記證,即行執業者,處新臺幣",
    "options": [
      "1500元以上3600元以下",
      "1000元以上1500元以下",
      "3600元以下 罰鍰。"
    ],
    "answer": 0,
    "explanation": "正確答案：1500元以上3600元以下",
    "mnemonic": "✅ 正確：1500元以上3600元以下"
  },
  {
    "id": "TM67",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人,任意拒載乘客或故意繞道行駛者,處新臺幣",
    "options": [
      "600元以上1200元以下",
      "1200元以上2400元以下",
      "3600元以下 罰鍰。"
    ],
    "answer": 0,
    "explanation": "正確答案：600元以上1200元以下",
    "mnemonic": "✅ 正確：600元以上1200元以下"
  },
  {
    "id": "TM68",
    "category": "交通法規",
    "type": "multiple",
    "question": "未滿六十歲前職業汽車駕駛執照應多久審驗一次?",
    "options": [
      "1年",
      "2年",
      "3年。"
    ],
    "answer": 2,
    "explanation": "正確答案：3年。",
    "mnemonic": "✅ 正確：3年。"
  },
  {
    "id": "TM69",
    "category": "交通法規",
    "type": "multiple",
    "question": "職業駕駛執照因逾期審驗被註銷後",
    "options": [
      "得申請換發同等車類之普通駕駛執照",
      "不得換發普通駕駛執照",
      "得換領輕型機車駕駛執照。"
    ],
    "answer": 0,
    "explanation": "正確答案：得申請換發同等車類之普通駕駛執照",
    "mnemonic": "✅ 正確：得申請換發同等車類之普通駕駛執照"
  },
  {
    "id": "TM70",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人執業登記證年度查驗逾期6個月以上仍不辦理者",
    "options": [
      "廢止其執業登記",
      "計程車駕駛人未滿6個月不得再辦理執業登記",
      "處以罰鍰。"
    ],
    "answer": 0,
    "explanation": "正確答案：廢止其執業登記",
    "mnemonic": "✅ 正確：廢止其執業登記"
  },
  {
    "id": "TM71",
    "category": "交通法規",
    "type": "multiple",
    "question": "二車道以上道路,其中心線為2條黃色實線時",
    "options": [
      "可以越過中心線,駛入來車車道",
      "如無前來車,於超車時才可越過",
      "不得越過中心線駛入來車車道內。"
    ],
    "answer": 2,
    "explanation": "正確答案：不得越過中心線駛入來車車道內。",
    "mnemonic": "✅ 正確：不得越過中心線駛入來車車道內。"
  },
  {
    "id": "TM72",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人擅自變更車頂燈,處汽車所有人",
    "options": [
      "吊扣執業登記證",
      "900元以上1,800元以下罰鍰",
      "以上皆是。"
    ],
    "answer": 1,
    "explanation": "正確答案：900元以上1,800元以下罰鍰",
    "mnemonic": "✅ 正確：900元以上1,800元以下罰鍰"
  },
  {
    "id": "TM74",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人於行駛道路時,使用手持式行動電話進行撥接或通話者,處新臺幣",
    "options": [
      "1,200元",
      "1,800元",
      "3,000元  罰鍰。"
    ],
    "answer": 2,
    "explanation": "正確答案：3,000元  罰鍰。",
    "mnemonic": "✅ 正確：3,000元  罰鍰。"
  },
  {
    "id": "TM75",
    "category": "交通法規",
    "type": "multiple",
    "question": "個人經營計程車客運業者之車輛,因擅自轉讓其他個人或公司行號,或未事先依規定核准僱用或交予他人駕駛,經撤銷其汽車運輸業營業執照及吊銷其營業車輛牌照者,該個人經營計程車原申請人於",
    "options": [
      "5年",
      "6年",
      "8年   內不得再申請個人經營計程車客運業,並吊銷其營業小客車駕駛人執業登記證,且5年內不得申辦。"
    ],
    "answer": 0,
    "explanation": "正確答案：5年",
    "mnemonic": "✅ 正確：5年"
  },
  {
    "id": "TM76",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人新領或換發執業登記證後,距年度查驗期間未滿",
    "options": [
      "3個月",
      "半年",
      "9個月   者,得准予隔年再行辦理。"
    ],
    "answer": 1,
    "explanation": "正確答案：半年",
    "mnemonic": "✅ 正確：半年"
  },
  {
    "id": "TM77",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人越區載客營業,處新臺幣",
    "options": [
      "6,000元以上1萬2,000元以下",
      "9,000元以上9萬元以下",
      "1萬5,000元以上15萬元以下 罰鍰。"
    ],
    "answer": 1,
    "explanation": "正確答案：9,000元以上9萬元以下",
    "mnemonic": "✅ 正確：9,000元以上9萬元以下"
  },
  {
    "id": "TM78",
    "category": "交通法規",
    "type": "multiple",
    "question": "二輛以上之汽車在道路上競駛、競技者經處吊扣該汽車牌照6個月,如再提供作前述違規使用應",
    "options": [
      "沒入該汽車",
      "吊銷該車牌照",
      "吊扣該車牌照6個月。"
    ],
    "answer": 0,
    "explanation": "正確答案：沒入該汽車",
    "mnemonic": "✅ 正確：沒入該汽車"
  },
  {
    "id": "TM79",
    "category": "交通法規",
    "type": "multiple",
    "question": "二輛以上之汽車在道路上競駛、競技者處汽車駕駛人新臺幣",
    "options": [
      "1萬元以上3萬元以下",
      "1萬5,000元以上6萬元以下",
      "3萬元以上9萬元以下罰鍰。"
    ],
    "answer": 2,
    "explanation": "正確答案：3萬元以上9萬元以下罰鍰。",
    "mnemonic": "✅ 正確：3萬元以上9萬元以下罰鍰。"
  },
  {
    "id": "TM80",
    "category": "交通法規",
    "type": "multiple",
    "question": "行車速率愈高其反應距離",
    "options": [
      "不變",
      "愈短",
      "愈長。"
    ],
    "answer": 2,
    "explanation": "正確答案：愈長。",
    "mnemonic": "✅ 正確：愈長。"
  },
  {
    "id": "TM81",
    "category": "交通法規",
    "type": "multiple",
    "question": "在雙向二車道上〝欲〞超越前行車,發現對向有來車,應該",
    "options": [
      "立即減速放棄超車",
      "馬上加速搶先超越",
      "按鳴喇叭,促來車減速或避讓。"
    ],
    "answer": 0,
    "explanation": "正確答案：立即減速放棄超車",
    "mnemonic": "✅ 正確：立即減速放棄超車"
  },
  {
    "id": "TM82",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車行駛於道路上哪些人需繫安全帶",
    "options": [
      "只需汽車駕駛人",
      "只需前座乘客",
      "汽車駕駛人及前後座乘客皆需要。"
    ],
    "answer": 2,
    "explanation": "正確答案：汽車駕駛人及前後座乘客皆需要。",
    "mnemonic": "✅ 正確：汽車駕駛人及前後座乘客皆需要。"
  },
  {
    "id": "TM83",
    "category": "交通法規",
    "type": "multiple",
    "question": "在行車時速40公里之路段汽車拋錨無法移置時",
    "options": [
      "應在車身後方5至30公尺處,豎立車輛故障標識",
      "開亮所有車燈,並時常連續按鳴喇叭",
      "顯示前後燈即可。"
    ],
    "answer": 0,
    "explanation": "正確答案：應在車身後方5至30公尺處,豎立車輛故障標識",
    "mnemonic": "📍 記路段：應在車身後方5至30公尺處,豎立車輛故障標識"
  },
  {
    "id": "TM84",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車行駛至交岔路口,如車道設有劃分島,劃分快慢車道者,在慢車道上行駛車輛",
    "options": [
      "不得左轉",
      "未設禁止左轉標誌者,即可以左轉",
      "並無規定。"
    ],
    "answer": 0,
    "explanation": "正確答案：不得左轉",
    "mnemonic": "✅ 正確：不得左轉"
  },
  {
    "id": "TM85",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車行駛至多車道交岔路口欲左轉彎,未利用左轉彎專用道,或未設左轉彎專用道路口,未利用內側車道轉彎者,應處新臺幣",
    "options": [
      "600元以上1,200元以下",
      "600元以上1,800元以下",
      "900元以上1,800元以下 罰鍰。"
    ],
    "answer": 1,
    "explanation": "正確答案：600元以上1,800元以下",
    "mnemonic": "✅ 正確：600元以上1,800元以下"
  },
  {
    "id": "TM86",
    "category": "交通法規",
    "type": "multiple",
    "question": "車輛遇有特殊情況,必須行駛道路左側時,應該",
    "options": [
      "加速快行",
      "減速慢行並注意前方來車及路旁行人",
      "多按鳴喇叭,使對面來車知道。"
    ],
    "answer": 1,
    "explanation": "正確答案：減速慢行並注意前方來車及路旁行人",
    "mnemonic": "✅ 正確：減速慢行並注意前方來車及路旁行人"
  },
  {
    "id": "TM87",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車在市區或交通頻繁處,在同一車道行駛時,後車與前車之距離,應保持",
    "options": [
      "1公尺以上",
      "3公尺以上",
      "隨時可以煞停 之距離。"
    ],
    "answer": 2,
    "explanation": "正確答案：隨時可以煞停 之距離。",
    "mnemonic": "✅ 正確：隨時可以煞停 之距離。"
  },
  {
    "id": "TM88",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車按鳴喇叭規定",
    "options": [
      "不得連續按鳴3次以上",
      "得連續按鳴4次",
      "按鳴次數無限制。"
    ],
    "answer": 0,
    "explanation": "正確答案：不得連續按鳴3次以上",
    "mnemonic": "✅ 正確：不得連續按鳴3次以上"
  },
  {
    "id": "TM89",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車會車時,相互之間隔,不得少於",
    "options": [
      "2公尺",
      "1公尺",
      "半公尺。"
    ],
    "answer": 2,
    "explanation": "正確答案：半公尺。",
    "mnemonic": "✅ 正確：半公尺。"
  },
  {
    "id": "TM90",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車發生交通事故遭受重大損壞,經修復後應實施",
    "options": [
      "定期檢驗",
      "臨時檢驗",
      "申領牌照檢驗。"
    ],
    "answer": 1,
    "explanation": "正確答案：臨時檢驗",
    "mnemonic": "✅ 正確：臨時檢驗"
  },
  {
    "id": "TM91",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車行駛同一車道,前車如須減速暫停時",
    "options": [
      "應預先顯示燈光或手勢,告知後車",
      "要停就停,不必顯示燈光與手勢",
      "先減低速度 ,再慢慢停車即可。"
    ],
    "answer": 0,
    "explanation": "正確答案：應預先顯示燈光或手勢,告知後車",
    "mnemonic": "✅ 正確：應預先顯示燈光或手勢,告知後車"
  },
  {
    "id": "TM92",
    "category": "交通法規",
    "type": "multiple",
    "question": "牌照借供他車使用或使用他車牌照行駛者,除罰鍰外,牌照應",
    "options": [
      "吊扣3個月",
      "吊銷",
      "吊扣6個月。"
    ],
    "answer": 1,
    "explanation": "正確答案：吊銷",
    "mnemonic": "💰 記罰鍰金額：吊銷"
  },
  {
    "id": "TM93",
    "category": "交通法規",
    "type": "multiple",
    "question": "違反道路交通管理事件之違規人,於違規舉發通知單簽收欄簽名收受通知單,其代表",
    "options": [
      "承認違規事實",
      "已收受該通知單",
      "以上皆是。"
    ],
    "answer": 1,
    "explanation": "正確答案：已收受該通知單",
    "mnemonic": "✅ 正確：已收受該通知單"
  },
  {
    "id": "TM94",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人,在快車道上依規定行駛,因行人或慢車不依規定,而致人受傷或死亡,依法應負刑事責任者",
    "options": [
      "一樣不變",
      "減輕其刑",
      "加重其刑。"
    ],
    "answer": 1,
    "explanation": "正確答案：減輕其刑",
    "mnemonic": "✅ 正確：減輕其刑"
  },
  {
    "id": "TM95",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人停車時,有併排停車之情事者,處汽車駕駛人新臺幣",
    "options": [
      "900元",
      "1,200元",
      "2,400元 罰鍰。"
    ],
    "answer": 2,
    "explanation": "正確答案：2,400元 罰鍰。",
    "mnemonic": "✅ 正確：2,400元 罰鍰。"
  },
  {
    "id": "TM96",
    "category": "交通法規",
    "type": "multiple",
    "question": "依道路交通安全規則規定,何者為汽車不得臨時停車處所?",
    "options": [
      "人行道",
      "彎道",
      "二者皆是。"
    ],
    "answer": 0,
    "explanation": "正確答案：人行道",
    "mnemonic": "✅ 正確：人行道"
  },
  {
    "id": "TM98",
    "category": "交通法規",
    "type": "multiple",
    "question": "依道路交通安全規則規定,何者為汽車不得停車處所?",
    "options": [
      "交通島",
      "槽化線",
      "二者皆是。"
    ],
    "answer": 2,
    "explanation": "正確答案：二者皆是。",
    "mnemonic": "✅ 正確：二者皆是。"
  },
  {
    "id": "TM102",
    "category": "交通法規",
    "type": "multiple",
    "question": "在高速公路同一車道上行駛之小型車輛時速在70公里時,前後兩車間最少距離應為",
    "options": [
      "25公尺",
      "35公尺",
      "45公尺。"
    ],
    "answer": 1,
    "explanation": "正確答案：35公尺",
    "mnemonic": "✅ 正確：35公尺"
  },
  {
    "id": "TM103",
    "category": "交通法規",
    "type": "multiple",
    "question": "在高速公路行車",
    "options": [
      "不得超速競駛,不得低速併行",
      "可以超速競駛,但不得低速併行",
      "不得超速競駛,卻可以低速併行。"
    ],
    "answer": 0,
    "explanation": "正確答案：不得超速競駛,不得低速併行",
    "mnemonic": "✅ 正確：不得超速競駛,不得低速併行"
  },
  {
    "id": "TM104",
    "category": "交通法規",
    "type": "multiple",
    "question": "車輛在高速公路行駛中",
    "options": [
      "不得利用路肩超車",
      "可以利用路肩超車",
      "僅能利用加速車道超車。"
    ],
    "answer": 0,
    "explanation": "正確答案：不得利用路肩超車",
    "mnemonic": "✅ 正確：不得利用路肩超車"
  },
  {
    "id": "TM105",
    "category": "交通法規",
    "type": "multiple",
    "question": "行車速度愈快,駕駛人的視野",
    "options": [
      "不變",
      "愈狹窄",
      "愈寬廣。"
    ],
    "answer": 1,
    "explanation": "正確答案：愈狹窄",
    "mnemonic": "✅ 正確：愈狹窄"
  },
  {
    "id": "TM106",
    "category": "交通法規",
    "type": "multiple",
    "question": "行駛高速公路駛入主線",
    "options": [
      "先在加速車道減速,確認安全後才可駛入",
      "啟開左方向燈即可駛入",
      "先在加速車道加速,確認安全後才可駛入。"
    ],
    "answer": 2,
    "explanation": "正確答案：先在加速車道加速,確認安全後才可駛入。",
    "mnemonic": "✅ 正確：先在加速車道加速,確認安全後才可駛入。"
  },
  {
    "id": "TM107",
    "category": "交通法規",
    "type": "multiple",
    "question": "在轉彎時發生車禍的原因為駕駛人",
    "options": [
      "僅疏忽視野死角",
      "僅疏忽內輪差",
      "二者皆是。"
    ],
    "answer": 2,
    "explanation": "正確答案：二者皆是。",
    "mnemonic": "✅ 正確：二者皆是。"
  },
  {
    "id": "TM108",
    "category": "交通法規",
    "type": "multiple",
    "question": "對汽車肇事責任,地區鑑定會之鑑定有異議,應",
    "options": [
      "絕對服從",
      "向覆議機關申請覆議",
      "向司法機關提出告訴。"
    ],
    "answer": 1,
    "explanation": "正確答案：向覆議機關申請覆議",
    "mnemonic": "✅ 正確：向覆議機關申請覆議"
  },
  {
    "id": "TM109",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車行駛於隧道內,應開啟頭燈,並採用",
    "options": [
      "近光燈",
      "遠光燈",
      "霧燈。"
    ],
    "answer": 0,
    "explanation": "正確答案：近光燈",
    "mnemonic": "✅ 正確：近光燈"
  },
  {
    "id": "TM110",
    "category": "交通法規",
    "type": "multiple",
    "question": "長隧道內設置停車彎,其目的是供?",
    "options": [
      "停車休息",
      "故障車輛停放",
      "前車阻路超車用。"
    ],
    "answer": 1,
    "explanation": "正確答案：故障車輛停放",
    "mnemonic": "✅ 正確：故障車輛停放"
  },
  {
    "id": "TM111",
    "category": "交通法規",
    "type": "multiple",
    "question": "車輛行駛於長隧道遇前方火災發生時,其逃生原則",
    "options": [
      "留在車內等待救援",
      "依車行反方向逃生",
      "依車行方向逃生。"
    ],
    "answer": 1,
    "explanation": "正確答案：依車行反方向逃生",
    "mnemonic": "✅ 正確：依車行反方向逃生"
  },
  {
    "id": "TM112",
    "category": "交通法規",
    "type": "multiple",
    "question": "長隧道之車行聯絡隧道(車行橫坑)",
    "options": [
      "供故障車輛停放",
      "危急必須開放時,車輛方得進入",
      "供一般車輛迴轉之用。"
    ],
    "answer": 1,
    "explanation": "正確答案：危急必須開放時,車輛方得進入",
    "mnemonic": "✅ 正確：危急必須開放時,車輛方得進入"
  },
  {
    "id": "TM113",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車行駛至交岔路口,其行進、轉彎,遇有交通指揮人員指揮與燈光號誌並用時,以",
    "options": [
      "交通指揮人員手勢為準",
      "燈光號誌為準",
      "二者遵守其中一項即可。"
    ],
    "answer": 0,
    "explanation": "正確答案：交通指揮人員手勢為準",
    "mnemonic": "✅ 正確：交通指揮人員手勢為準"
  },
  {
    "id": "TM114",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車牌照為行車之許可憑證,包括",
    "options": [
      "號牌",
      "行車執照",
      "以上皆是。"
    ],
    "answer": 2,
    "explanation": "正確答案：以上皆是。",
    "mnemonic": "✅ 正確：以上皆是。"
  },
  {
    "id": "TM115",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車下列何種設備規格不得變更?",
    "options": [
      "顏色",
      "頭燈",
      "方向盤位置。"
    ],
    "answer": 2,
    "explanation": "正確答案：方向盤位置。",
    "mnemonic": "✅ 正確：方向盤位置。"
  },
  {
    "id": "TM116",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車下列何種設備規格得以變更,但變更後應向公路監理機關申請臨檢驗?",
    "options": [
      "頭燈",
      "懸吊系統",
      "方向盤位置。"
    ],
    "answer": 0,
    "explanation": "正確答案：頭燈",
    "mnemonic": "✅ 正確：頭燈"
  },
  {
    "id": "TM117",
    "category": "交通法規",
    "type": "multiple",
    "question": "檢驗不合格汽車,責令於多久時間內整修完善申請覆驗?",
    "options": [
      "1個月",
      "3個月",
      "6個月。"
    ],
    "answer": 0,
    "explanation": "正確答案：1個月",
    "mnemonic": "✅ 正確：1個月"
  },
  {
    "id": "TM118",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車設置車頂廣告看板架者,應檢具相關證明文件,向何單位申請檢驗及變更登記?",
    "options": [
      "公路監理機關",
      "建設局",
      "警察機關。"
    ],
    "answer": 0,
    "explanation": "正確答案：公路監理機關",
    "mnemonic": "✅ 正確：公路監理機關"
  },
  {
    "id": "TM119",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車行至交岔路口欲轉彎時,應距交岔路口多少公尺顯示方向燈?",
    "options": [
      "10公尺",
      "20公尺",
      "30公尺。"
    ],
    "answer": 2,
    "explanation": "正確答案：30公尺。",
    "mnemonic": "📏 距離：30公尺。"
  },
  {
    "id": "TM120",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車車窗玻璃上",
    "options": [
      "可黏貼不透明反光紙",
      "不得黏貼不透明之色紙或隔熱紙",
      "應有窗簾。"
    ],
    "answer": 1,
    "explanation": "正確答案：不得黏貼不透明之色紙或隔熱紙",
    "mnemonic": "✅ 正確：不得黏貼不透明之色紙或隔熱紙"
  },
  {
    "id": "TM121",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車行駛至交岔路口,如車道設有劃分島,劃分快慢車道,未設禁止左轉或右轉標誌者,在快車道上行駛車輛",
    "options": [
      "不得右轉",
      "不得左轉",
      "並無規定。"
    ],
    "answer": 0,
    "explanation": "正確答案：不得右轉",
    "mnemonic": "✅ 正確：不得右轉"
  },
  {
    "id": "TM122",
    "category": "交通法規",
    "type": "multiple",
    "question": "夜間會車,應使用",
    "options": [
      "遠光燈",
      "近光燈",
      "熄燈避讓即可。"
    ],
    "answer": 1,
    "explanation": "正確答案：近光燈",
    "mnemonic": "✅ 正確：近光燈"
  },
  {
    "id": "TM123",
    "category": "交通法規",
    "type": "multiple",
    "question": "車輛行至無號誌或號誌故障而無交通指揮人員指揮之交岔路口",
    "options": [
      "支線道車應讓幹線道車先行",
      "少車道車讓多車道車先行",
      "以上皆是。"
    ],
    "answer": 2,
    "explanation": "正確答案：以上皆是。",
    "mnemonic": "✅ 正確：以上皆是。"
  },
  {
    "id": "TM124",
    "category": "交通法規",
    "type": "multiple",
    "question": "行車速度,依速限標誌或標線之規定,無標誌或標線者,行車時速不得超過50公里。但在未劃設車道線、行車分向線或分向限制線之道路,或設有快慢車道分隔線之慢車道,時速不得超過",
    "options": [
      "40公里",
      "50公里",
      "60公里。"
    ],
    "answer": 0,
    "explanation": "正確答案：40公里",
    "mnemonic": "✅ 正確：40公里"
  },
  {
    "id": "TM126",
    "category": "交通法規",
    "type": "multiple",
    "question": "速度較慢之小型汽車,應行駛",
    "options": [
      "內側車道",
      "外側車道",
      "慢車道。"
    ],
    "answer": 1,
    "explanation": "正確答案：外側車道",
    "mnemonic": "✅ 正確：外側車道"
  },
  {
    "id": "TM127",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車在同向二車道以上之道路行駛,小型車應行駛",
    "options": [
      "內側車道",
      "外側車道",
      "內外側車道均可,但不得任意變換車道。"
    ],
    "answer": 2,
    "explanation": "正確答案：內外側車道均可,但不得任意變換車道。",
    "mnemonic": "✅ 正確：內外側車道均可,但不得任意變換車道。"
  },
  {
    "id": "TM128",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車行經設有彎道、坡路、狹路、狹橋、隧道、學校、醫院標誌之路段時,應該",
    "options": [
      "減速慢行,作隨時停車之準備",
      "多按鳴喇叭,使行人注意",
      "加速通過以免人車擁塞。"
    ],
    "answer": 0,
    "explanation": "正確答案：減速慢行,作隨時停車之準備",
    "mnemonic": "📍 記路段：減速慢行,作隨時停車之準備"
  },
  {
    "id": "TM129",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車在峻狹坡道路會車時,應該",
    "options": [
      "下坡車讓上坡車先行",
      "上坡車讓下坡車先行",
      "沒有規定。"
    ],
    "answer": 0,
    "explanation": "正確答案：下坡車讓上坡車先行",
    "mnemonic": "✅ 正確：下坡車讓上坡車先行"
  },
  {
    "id": "TM130",
    "category": "交通法規",
    "type": "multiple",
    "question": "在市區交通頻繁之道路",
    "options": [
      "按鳴喇叭兩長聲後,可以超車",
      "按鳴喇叭兩短聲後,可以超車",
      "不可鳴喇叭或超車。"
    ],
    "answer": 2,
    "explanation": "正確答案：不可鳴喇叭或超車。",
    "mnemonic": "✅ 正確：不可鳴喇叭或超車。"
  },
  {
    "id": "TM132",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車行近行人穿越道前,遇行人雖走在行人穿越道上穿越道路但闖紅燈時,應該",
    "options": [
      "依號誌指示通過",
      "仍應暫停讓行人優先通過",
      "按鳴喇叭警告行人後加速通過。"
    ],
    "answer": 1,
    "explanation": "正確答案：仍應暫停讓行人優先通過",
    "mnemonic": "✅ 正確：仍應暫停讓行人優先通過"
  },
  {
    "id": "TM133",
    "category": "交通法規",
    "type": "multiple",
    "question": "鐵路平交道遮斷器未放下,或看守人員未表示停止時,應該",
    "options": [
      "仍應看、聽鐵路兩端確無火車駛來,始得通過",
      "加速通過",
      "俟看守人表示後通過。"
    ],
    "answer": 0,
    "explanation": "正確答案：仍應看、聽鐵路兩端確無火車駛來,始得通過",
    "mnemonic": "✅ 正確：仍應看、聽鐵路兩端確無火車駛來,始得通過"
  },
  {
    "id": "TM134",
    "category": "交通法規",
    "type": "multiple",
    "question": "下坡行車時應",
    "options": [
      "為節省油料可關閉電門放空檔",
      "不得將引擎熄火放空檔滑行",
      "引擎不熄火、放空檔滑行。"
    ],
    "answer": 1,
    "explanation": "正確答案：不得將引擎熄火放空檔滑行",
    "mnemonic": "✅ 正確：不得將引擎熄火放空檔滑行"
  },
  {
    "id": "TM135",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車變換車道時,應先",
    "options": [
      "按鳴喇叭",
      "開亮頭燈警示",
      "顯示方向燈或手勢。"
    ],
    "answer": 2,
    "explanation": "正確答案：顯示方向燈或手勢。",
    "mnemonic": "✅ 正確：顯示方向燈或手勢。"
  },
  {
    "id": "TM136",
    "category": "交通法規",
    "type": "multiple",
    "question": "在彎道、坡道、橋樑、隧道、鐵路平交道等處",
    "options": [
      "可以迴車",
      "不得迴車",
      "減速至5公里左右始可迴車。"
    ],
    "answer": 1,
    "explanation": "正確答案：不得迴車",
    "mnemonic": "✅ 正確：不得迴車"
  },
  {
    "id": "TM137",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車行駛中遇濃霧,應該",
    "options": [
      "使用方向燈",
      "煞車燈",
      "開亮頭燈。"
    ],
    "answer": 2,
    "explanation": "正確答案：開亮頭燈。",
    "mnemonic": "✅ 正確：開亮頭燈。"
  },
  {
    "id": "TM138",
    "category": "交通法規",
    "type": "multiple",
    "question": "交岔路口、公共汽車招呼站多少公尺內不得臨時停車?",
    "options": [
      "10公尺",
      "20公尺",
      "30公尺。"
    ],
    "answer": 0,
    "explanation": "正確答案：10公尺",
    "mnemonic": "📏 距離：10公尺"
  },
  {
    "id": "TM139",
    "category": "交通法規",
    "type": "multiple",
    "question": "在彎道、狹路、橋樑、圓環、隧道、鐵路平交道、單行道、快車道、陡坡等危險地帶,或交通頻繁處所",
    "options": [
      "不得倒車",
      "可以倒車",
      "速度減慢後始可倒車。"
    ],
    "answer": 0,
    "explanation": "正確答案：不得倒車",
    "mnemonic": "✅ 正確：不得倒車"
  },
  {
    "id": "TM140",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車停車時應",
    "options": [
      "依車輛順行方向緊靠道路右側",
      "緊靠道路左側",
      "在比較方便路段。"
    ],
    "answer": 0,
    "explanation": "正確答案：依車輛順行方向緊靠道路右側",
    "mnemonic": "✅ 正確：依車輛順行方向緊靠道路右側"
  },
  {
    "id": "TM141",
    "category": "交通法規",
    "type": "multiple",
    "question": "車輛引擎底盤、電系、車身損壞不堪使用時,應",
    "options": [
      "向公路監理機關申請報廢,繳回牌照",
      "報廢之車輛任意丟棄",
      "連同號牌賣給舊貨商人。"
    ],
    "answer": 0,
    "explanation": "正確答案：向公路監理機關申請報廢,繳回牌照",
    "mnemonic": "✅ 正確：向公路監理機關申請報廢,繳回牌照"
  },
  {
    "id": "TM142",
    "category": "交通法規",
    "type": "multiple",
    "question": "後車超越前車時,應該",
    "options": [
      "由前車右側超車",
      "由前車左側超越",
      "沒有規定由那側超越。"
    ],
    "answer": 1,
    "explanation": "正確答案：由前車左側超越",
    "mnemonic": "✅ 正確：由前車左側超越"
  },
  {
    "id": "TM143",
    "category": "交通法規",
    "type": "multiple",
    "question": "在鐵路平交道、交岔口、快車道、行人穿越道",
    "options": [
      "可以停車",
      "可以臨時停車",
      "不得臨時停車。"
    ],
    "answer": 2,
    "explanation": "正確答案：不得臨時停車。",
    "mnemonic": "✅ 正確：不得臨時停車。"
  },
  {
    "id": "TM145",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車裝載乘客",
    "options": [
      "不得超過核定人數",
      "視須要來決定",
      "沒有規定或限制。"
    ],
    "answer": 0,
    "explanation": "正確答案：不得超過核定人數",
    "mnemonic": "✅ 正確：不得超過核定人數"
  },
  {
    "id": "TM146",
    "category": "交通法規",
    "type": "multiple",
    "question": "轉彎之車輛在枕木紋行人穿越道前,應",
    "options": [
      "鳴喇叭提高行人注意",
      "讓行人優先通過",
      "加速通過。"
    ],
    "answer": 1,
    "explanation": "正確答案：讓行人優先通過",
    "mnemonic": "✅ 正確：讓行人優先通過"
  },
  {
    "id": "TM147",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人,駕駛汽車發生故障不能行駛不設法移置至不妨礙交通處所,應處新臺幣",
    "options": [
      "600元以上1,200元以下",
      "600元以上1,800元以下",
      "1,500元以上3,000元以下 罰鍰。"
    ],
    "answer": 2,
    "explanation": "正確答案：1,500元以上3,000元以下 罰鍰。",
    "mnemonic": "✅ 正確：1,500元以上3,000元以下 罰鍰。"
  },
  {
    "id": "TM148",
    "category": "交通法規",
    "type": "multiple",
    "question": "營業車輛之收費基準的法源為",
    "options": [
      "汽車運輸業管理規則",
      "道路交通安全規則",
      "汽車客貨運運價準則。"
    ],
    "answer": 2,
    "explanation": "正確答案：汽車客貨運運價準則。",
    "mnemonic": "✅ 正確：汽車客貨運運價準則。"
  },
  {
    "id": "TM149",
    "category": "交通法規",
    "type": "multiple",
    "question": "經中央公路主管機關核准之非中華民國國民或法人,得申請投資經營特許之汽車運輸業,但不包括",
    "options": [
      "小客車租賃業",
      "汽車貨運業",
      "計程車客運業。"
    ],
    "answer": 2,
    "explanation": "正確答案：計程車客運業。",
    "mnemonic": "✅ 正確：計程車客運業。"
  },
  {
    "id": "TM150",
    "category": "交通法規",
    "type": "multiple",
    "question": "公路、街道等供公眾通行之地方,係道路交通管理處罰條例所稱之",
    "options": [
      "道路",
      "通路",
      "通道。"
    ],
    "answer": 0,
    "explanation": "正確答案：道路",
    "mnemonic": "✅ 正確：道路"
  },
  {
    "id": "TM151",
    "category": "交通法規",
    "type": "multiple",
    "question": "車輛停放於道路兩側或停車場所,而不立即行駛,稱為",
    "options": [
      "停車",
      "臨時停車",
      "側車。"
    ],
    "answer": 0,
    "explanation": "正確答案：停車",
    "mnemonic": "✅ 正確：停車"
  },
  {
    "id": "TM152",
    "category": "交通法規",
    "type": "multiple",
    "question": "民眾得檢具違反道路交通管理處罰條例之違規證據資料向",
    "options": [
      "警察機關",
      "教育機關",
      "道路養護機關 檢舉,經查證屬實者,應即舉發。"
    ],
    "answer": 0,
    "explanation": "正確答案：警察機關",
    "mnemonic": "✅ 正確：警察機關"
  },
  {
    "id": "TM153",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人有下列何種情形,當場不能或不宜攔截製單舉發者,得逕行舉發",
    "options": [
      "酒後駕車",
      "無照駕駛",
      "闖紅燈。"
    ],
    "answer": 2,
    "explanation": "正確答案：闖紅燈。",
    "mnemonic": "✅ 正確：闖紅燈。"
  },
  {
    "id": "TM154",
    "category": "交通法規",
    "type": "multiple",
    "question": "逕行舉發違規舉發通知單,應以下列何者為被通知人",
    "options": [
      "汽車所有人",
      "汽車駕駛人",
      "二者皆可。"
    ],
    "answer": 0,
    "explanation": "正確答案：汽車所有人",
    "mnemonic": "✅ 正確：汽車所有人"
  },
  {
    "id": "TM155",
    "category": "交通法規",
    "type": "multiple",
    "question": "依據道路交通管理處罰條例第16條，計程車未依規定裝置執業登記證插座者，處",
    "options": [
      "汽車駕駛人",
      "汽車所有人",
      "二者皆可新臺幣900元以上1800元以下罰鍰。"
    ],
    "answer": 1,
    "explanation": "正確答案：汽車所有人",
    "mnemonic": "✅ 正確：汽車所有人"
  },
  {
    "id": "TM156",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車未依規定裝置車頂燈者,處汽車所有人新臺幣",
    "options": [
      "300元以上600元以下",
      "600元以上900元以下",
      "900元以上1,800元以下 罰鍰。"
    ],
    "answer": 2,
    "explanation": "正確答案：900元以上1,800元以下 罰鍰。",
    "mnemonic": "✅ 正確：900元以上1,800元以下 罰鍰。"
  },
  {
    "id": "TM157",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人未依規定於右前座椅椅背置放執業登記證副證者,處新臺幣",
    "options": [
      "900元",
      "1,200元",
      "1,500元 罰鍰。"
    ],
    "answer": 2,
    "explanation": "正確答案：1,500元 罰鍰。",
    "mnemonic": "✅ 正確：1,500元 罰鍰。"
  },
  {
    "id": "TM158",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人,駕駛汽車行車速度超過規定之最高時速40公里以上者,應如何處罰?",
    "options": [
      "處新臺幣6,000元以上2萬4,000元以下罰鍰並當場禁止其駕駛",
      "吊扣該汽車牌照6個月",
      "二者皆是。"
    ],
    "answer": 1,
    "explanation": "正確答案：吊扣該汽車牌照6個月",
    "mnemonic": "✅ 正確：吊扣該汽車牌照6個月"
  },
  {
    "id": "TM159",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人,駕駛汽車轉彎時,有下列何者正確?",
    "options": [
      "轉彎車應讓直行車先行",
      "轉彎車已開始轉彎,直行車應讓轉彎車先行",
      "二者皆對。"
    ],
    "answer": 0,
    "explanation": "正確答案：轉彎車應讓直行車先行",
    "mnemonic": "✅ 正確：轉彎車應讓直行車先行"
  },
  {
    "id": "TM160",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人駕駛汽車轉彎時,下列何者正確?",
    "options": [
      "行經交岔路口於路口中心處左轉彎",
      "在多車道右轉彎,先駛入外側車道",
      "二者皆是。"
    ],
    "answer": 2,
    "explanation": "正確答案：二者皆是。",
    "mnemonic": "✅ 正確：二者皆是。"
  },
  {
    "id": "TM161",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人駕駛汽車轉彎時,直行車佔用左轉專用車道,應處新臺幣",
    "options": [
      "600元以上1,200元以下",
      "600元以上1,800元以下",
      "1,200元以上3,600元以下 罰鍰。"
    ],
    "answer": 1,
    "explanation": "正確答案：600元以上1,800元以下",
    "mnemonic": "✅ 正確：600元以上1,800元以下"
  },
  {
    "id": "TM162",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人迴車時,有下列何種情形,應處以罰鍰?",
    "options": [
      "在彎道路段迴車",
      "在隧道路段迴車迴",
      "二者皆是。"
    ],
    "answer": 2,
    "explanation": "正確答案：二者皆是。",
    "mnemonic": "💰 記罰鍰金額：二者皆是。"
  },
  {
    "id": "TM163",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人迴車時,下列何種情形,符合規定?",
    "options": [
      "在禁止左轉路段迴車",
      "行經圓環路口,繞行圓環迴車",
      "設有雙黃實線路段迴車。"
    ],
    "answer": 1,
    "explanation": "正確答案：行經圓環路口,繞行圓環迴車",
    "mnemonic": "✅ 正確：行經圓環路口,繞行圓環迴車"
  },
  {
    "id": "TM164",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人倒車時,有下列何種情形,應處以罰鍰?",
    "options": [
      "在快車道倒車",
      "倒車注意車輛、行人",
      "不在單行道路段倒車。"
    ],
    "answer": 0,
    "explanation": "正確答案：在快車道倒車",
    "mnemonic": "💰 記罰鍰金額：在快車道倒車"
  },
  {
    "id": "TM165",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人倒車時,下列何種情形,符合規定",
    "options": [
      "倒車前未顯示倒車燈光",
      "不在狹路倒車",
      "倒車時不注意行人。"
    ],
    "answer": 1,
    "explanation": "正確答案：不在狹路倒車",
    "mnemonic": "✅ 正確：不在狹路倒車"
  },
  {
    "id": "TM166",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人,有下列何種情形,應處以罰鍰?",
    "options": [
      "行經坡道,上坡時蛇行前進",
      "下坡時使用低速檔",
      "依規定行經渡口。"
    ],
    "answer": 0,
    "explanation": "正確答案：行經坡道,上坡時蛇行前進",
    "mnemonic": "💰 記罰鍰金額：行經坡道,上坡時蛇行前進"
  },
  {
    "id": "TM167",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人,行經有燈光號誌管制之交岔路口闖紅燈者,處新臺幣",
    "options": [
      "900元以上1,200元以下",
      "1,200元1,800元以下",
      "1,800元以上5,400元以下 罰鍰。"
    ],
    "answer": 2,
    "explanation": "正確答案：1,800元以上5,400元以下 罰鍰。",
    "mnemonic": "✅ 正確：1,800元以上5,400元以下 罰鍰。"
  },
  {
    "id": "TM168",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人,行經有燈光號誌管制之交岔路口紅燈右轉者,處新臺幣",
    "options": [
      "300元以上600元以下",
      "600元以上1,800元以下",
      "1,800元以上5,400元以下罰鍰。"
    ],
    "answer": 1,
    "explanation": "正確答案：600元以上1,800元以下",
    "mnemonic": "✅ 正確：600元以上1,800元以下"
  },
  {
    "id": "TM169",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人,駕車在鐵路平交道有下列何種情形,應處以罰鍰?",
    "options": [
      "不遵守看守人員之指示",
      "遮斷器開始放下即停車",
      "警鈴響即停車。"
    ],
    "answer": 0,
    "explanation": "正確答案：不遵守看守人員之指示",
    "mnemonic": "💰 記罰鍰金額：不遵守看守人員之指示"
  },
  {
    "id": "TM170",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人於非單行道路段臨時停車時,應依順行方向緊靠道路右側,其右前後輪胎距緣石或路面邊緣不得超過",
    "options": [
      "30公分",
      "60公分",
      "90公分。"
    ],
    "answer": 1,
    "explanation": "正確答案：60公分",
    "mnemonic": "📍 記路段：60公分"
  },
  {
    "id": "TM171",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人臨時停車時,下列何種情形,符合規定?",
    "options": [
      "距交岔路口8公尺",
      "距消防車出、入口8公尺",
      "距公共汽車招呼站8公尺。"
    ],
    "answer": 1,
    "explanation": "正確答案：距消防車出、入口8公尺",
    "mnemonic": "✅ 正確：距消防車出、入口8公尺"
  },
  {
    "id": "TM172",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人,駕駛汽車有下列情形者,應處罰鍰",
    "options": [
      "依規定保持前、後車距離",
      "遇紅燈依車道連貫暫停",
      "前行之車道交通擁塞而逕行駛入交岔路口內,致號誌轉換後仍未能通過,妨礙其他車輛通行。"
    ],
    "answer": 2,
    "explanation": "正確答案：前行之車道交通擁塞而逕行駛入交岔路口內,致號誌轉換後仍未能通過,妨礙其他車輛通行。",
    "mnemonic": "💰 記罰鍰金額：前行之車道交通擁塞而逕行駛入交岔路口內,致號誌轉換後仍未能通過,妨礙其他車輛通行。"
  },
  {
    "id": "TM173",
    "category": "交通法規",
    "type": "multiple",
    "question": "肇事車輛機件及車上痕跡證據尚須檢驗者,得予暫時扣留處理,其扣留期間最長",
    "options": [
      "3個月",
      "4個月",
      "5個月。"
    ],
    "answer": 0,
    "explanation": "正確答案：3個月",
    "mnemonic": "✅ 正確：3個月"
  },
  {
    "id": "TM174",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人違規記點處罰,下列敘述何者有誤?",
    "options": [
      "1年內記點共達6點者,吊扣駕駛執照1個月",
      "1年內記點共達12點者,吊扣駕駛執照2個月",
      "2年內吊扣駕駛執照2次,再違反記1點之行為者,吊銷其駕駛執照。"
    ],
    "answer": 0,
    "explanation": "正確答案：1年內記點共達6點者,吊扣駕駛執照1個月",
    "mnemonic": "✅ 正確：1年內記點共達6點者,吊扣駕駛執照1個月"
  },
  {
    "id": "TM175",
    "category": "交通法規",
    "type": "multiple",
    "question": "依道路交通管理處罰條例第63條規定,汽車駕駛人,行經有燈光號誌管制之交岔路口闖紅燈者,記違規點數",
    "options": [
      "1點",
      "3點",
      "5點。"
    ],
    "answer": 1,
    "explanation": "正確答案：3點",
    "mnemonic": "✅ 正確：3點"
  },
  {
    "id": "TM176",
    "category": "交通法規",
    "type": "multiple",
    "question": "依道路交通管理處罰條例第63條規定,汽車駕駛人,不遵守鐵路平交道看守人員之指示,強行闖越者,記違規點數",
    "options": [
      "1點",
      "3點",
      "5點。"
    ],
    "answer": 1,
    "explanation": "正確答案：3點",
    "mnemonic": "✅ 正確：3點"
  },
  {
    "id": "TM177",
    "category": "交通法規",
    "type": "multiple",
    "question": "依道路交通管理處罰條例第63條規定,汽車駕駛人,行車速度,超過規定之最高時速60公里以上者,記違規點數",
    "options": [
      "1點",
      "3點",
      "5點。"
    ],
    "answer": 1,
    "explanation": "正確答案：3點",
    "mnemonic": "✅ 正確：3點"
  },
  {
    "id": "TM178",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人,撞傷正執行交通勤務中之警察,吊銷其駕駛執照者,幾年內不得考領駕照?",
    "options": [
      "3年",
      "4年",
      "5年。"
    ],
    "answer": 0,
    "explanation": "正確答案：3年",
    "mnemonic": "✅ 正確：3年"
  },
  {
    "id": "TM179",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人,違反道路交通安全規則肇事致人死亡,吊銷其駕駛執照者,幾年內不得考領駕照?",
    "options": [
      "1年",
      "3年",
      "5年。"
    ],
    "answer": 1,
    "explanation": "正確答案：3年",
    "mnemonic": "✅ 正確：3年"
  },
  {
    "id": "TM180",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人,因違反處罰條例之規定,受吊銷駕駛執照處分時,下列敘述何者正確?",
    "options": [
      "僅吊銷該駕照",
      "吊銷該級車類以下之駕照",
      "吊銷其持有各級車類之駕照。"
    ],
    "answer": 2,
    "explanation": "正確答案：吊銷其持有各級車類之駕照。",
    "mnemonic": "✅ 正確：吊銷其持有各級車類之駕照。"
  },
  {
    "id": "TM181",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人,因於駕駛執照吊扣期間駕車,受吊銷駕駛執照處分,幾年內不得考領?",
    "options": [
      "1年",
      "3年",
      "5年。"
    ],
    "answer": 0,
    "explanation": "正確答案：1年",
    "mnemonic": "✅ 正確：1年"
  },
  {
    "id": "TM182",
    "category": "交通法規",
    "type": "multiple",
    "question": "依道路交通管理處罰條例規定,受舉發違規之受處罰人,認為受舉發之行為應歸責他人者,應於何時提出",
    "options": [
      "應到案日期前",
      "裁決後",
      "應到案日期後。"
    ],
    "answer": 0,
    "explanation": "正確答案：應到案日期前",
    "mnemonic": "✅ 正確：應到案日期前"
  },
  {
    "id": "TM183",
    "category": "交通法規",
    "type": "multiple",
    "question": "依道路交通管理處罰條例規定,受舉發違規之受處罰人,認為受舉發之行為應歸責他人者,應提供哪些事項?",
    "options": [
      "相關證據及應歸責人相關證明文件",
      "告知應歸責人",
      "以上皆是。"
    ],
    "answer": 2,
    "explanation": "正確答案：以上皆是。",
    "mnemonic": "✅ 正確：以上皆是。"
  },
  {
    "id": "TM184",
    "category": "交通法規",
    "type": "multiple",
    "question": "禁止臨時停車處所停車逕行舉發案件,駕駛人未能將汽車移置每逾",
    "options": [
      "1小時",
      "2小時",
      "6小時 得連續舉發之。"
    ],
    "answer": 1,
    "explanation": "正確答案：2小時",
    "mnemonic": "✅ 正確：2小時"
  },
  {
    "id": "TM185",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人,無駕駛執照駕車,因而致人死亡,依法應負刑事責任者,加重其刑至",
    "options": [
      "二分之一",
      "三分之二",
      "四分之三。"
    ],
    "answer": 0,
    "explanation": "正確答案：二分之一",
    "mnemonic": "✅ 正確：二分之一"
  },
  {
    "id": "TM186",
    "category": "交通法規",
    "type": "multiple",
    "question": "違反道路交通管理處罰條例之行為,自行為成立之日起,逾",
    "options": [
      "1個月",
      "2個月",
      "3個月 不得舉發。"
    ],
    "answer": 1,
    "explanation": "正確答案：2個月",
    "mnemonic": "✅ 正確：2個月"
  },
  {
    "id": "TM187",
    "category": "交通法規",
    "type": "multiple",
    "question": "違反道路交通管理處罰條例之行為舉發有期間限制,但汽車肇事致人死亡案件,因肇事責任不明,已送鑑定者,其期間如何計算?",
    "options": [
      "鑑定終結之日",
      "送達鑑定機關之日",
      "鑑定送出之日 起算。"
    ],
    "answer": 0,
    "explanation": "正確答案：鑑定終結之日",
    "mnemonic": "✅ 正確：鑑定終結之日"
  },
  {
    "id": "TM188",
    "category": "交通法規",
    "type": "multiple",
    "question": "二以上違反道路交通管理之行為,應如何處罰?",
    "options": [
      "分別舉發處罰",
      "合併舉發處罰",
      "沒有規定。"
    ],
    "answer": 0,
    "explanation": "正確答案：分別舉發處罰",
    "mnemonic": "✅ 正確：分別舉發處罰"
  },
  {
    "id": "TM189",
    "category": "交通法規",
    "type": "multiple",
    "question": "一行為同時觸犯刑事法律及違反道路交通管理處罰條例者,依何法處罰之?",
    "options": [
      "刑事法律",
      "處罰條例",
      "視行為特性而定。"
    ],
    "answer": 0,
    "explanation": "正確答案：刑事法律",
    "mnemonic": "✅ 正確：刑事法律"
  },
  {
    "id": "TM190",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人有道路交通管理處罰條例第36條情形,應廢止其執業登記之案件由何機關處罰",
    "options": [
      "公路主管機關",
      "發證之警察機關",
      "駕籍地監理機關。"
    ],
    "answer": 1,
    "explanation": "正確答案：發證之警察機關",
    "mnemonic": "✅ 正確：發證之警察機關"
  },
  {
    "id": "TM191",
    "category": "交通法規",
    "type": "multiple",
    "question": "當場舉發填製違反道路交通管理事件通知單後,當事人拒絕簽章及收受者,下列敘述何者有誤?",
    "options": [
      "告知其應到案時間及處所",
      "記明事由與告知事項",
      "事後會補寄該通知單。"
    ],
    "answer": 2,
    "explanation": "正確答案：事後會補寄該通知單。",
    "mnemonic": "✅ 正確：事後會補寄該通知單。"
  },
  {
    "id": "TM192",
    "category": "交通法規",
    "type": "multiple",
    "question": "逕行舉發汽車行車速度超過規定之最高速限之情形,下列何者得連續舉發之?",
    "options": [
      "違規地點相距3公里以上",
      "行駛經過1個路口以上",
      "二者皆是。"
    ],
    "answer": 1,
    "explanation": "正確答案：行駛經過1個路口以上",
    "mnemonic": "✅ 正確：行駛經過1個路口以上"
  },
  {
    "id": "TM193",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人有道路交通管理處罰條例第36條之情形,應受吊扣執業登記證處分者,吊扣執業登記證之機關為",
    "options": [
      "發證警察機關",
      "公路主管機關",
      "駕籍地監理機關。"
    ],
    "answer": 0,
    "explanation": "正確答案：發證警察機關",
    "mnemonic": "✅ 正確：發證警察機關"
  },
  {
    "id": "TM194",
    "category": "交通法規",
    "type": "multiple",
    "question": "違反道路交通管理處罰條例行為之處罰,處罰機關於",
    "options": [
      "裁決前",
      "裁決中",
      "裁決後  給予違規行為人陳述之機會。"
    ],
    "answer": 0,
    "explanation": "正確答案：裁決前",
    "mnemonic": "✅ 正確：裁決前"
  },
  {
    "id": "TM195",
    "category": "交通法規",
    "type": "multiple",
    "question": "下列何者非屬得不經裁決逕依基準表期限內自動繳納之規定收繳罰鍰結案之構成要件?",
    "options": [
      "依限期到案",
      "有繼續調查必要",
      "行為人對舉發事實承認無訛。"
    ],
    "answer": 1,
    "explanation": "正確答案：有繼續調查必要",
    "mnemonic": "💰 記罰鍰金額：有繼續調查必要"
  },
  {
    "id": "TM196",
    "category": "交通法規",
    "type": "multiple",
    "question": "違反道路交通管理事件,行為人認為舉發之事實與違規情形相符者,得於",
    "options": [
      "接獲通知單後",
      "行為後",
      "接獲通知單前 向指定之處所,逕依裁罰基準執行並繳納罰鍰結案。"
    ],
    "answer": 0,
    "explanation": "正確答案：接獲通知單後",
    "mnemonic": "✅ 正確：接獲通知單後"
  },
  {
    "id": "TM197",
    "category": "交通法規",
    "type": "multiple",
    "question": "違反道路交通管理事件行為人,以郵局即時銷案方式繳納罰鍰者,下列敘述何者為非?",
    "options": [
      "罰鍰金額款項、手續費及通知單併交郵局窗口",
      "郵局製給收據存執",
      "處罰機關應另寄發收據。"
    ],
    "answer": 2,
    "explanation": "正確答案：處罰機關應另寄發收據。",
    "mnemonic": "💰 記罰鍰金額：處罰機關應另寄發收據。"
  },
  {
    "id": "TM198",
    "category": "交通法規",
    "type": "multiple",
    "question": "下列何者非屬違反道路交通管理事件受處罰人得關申請分期繳納之情形",
    "options": [
      "義務人經濟狀況無法一次完納",
      "因天災致遭受重大財產損失",
      "不想一次繳納。"
    ],
    "answer": 2,
    "explanation": "正確答案：不想一次繳納。",
    "mnemonic": "✅ 正確：不想一次繳納。"
  },
  {
    "id": "TM199",
    "category": "交通法規",
    "type": "multiple",
    "question": "經核准辦理分期繳納之違反道路交通管理事件受處罰案件,下列執行規定何者為非?",
    "options": [
      "如有一期違約未按時繳納,視同全部到期",
      "未繳納之罰鍰應移送強制執行",
      "有二期違約未按時繳納,方視同全部到期。"
    ],
    "answer": 2,
    "explanation": "正確答案：有二期違約未按時繳納,方視同全部到期。",
    "mnemonic": "✅ 正確：有二期違約未按時繳納,方視同全部到期。"
  },
  {
    "id": "TM200",
    "category": "交通法規",
    "type": "multiple",
    "question": "違反道路交通管理事件,受處分人未依規定聲明異議,亦不依裁決辦理者,下列執行規定何者為非?",
    "options": [
      "罰鍰不繳者,依法移送強制執行",
      "經處分吊銷駕駛執照者,逕行註銷",
      "經處分廢止執業登記者,其執業登記證不必收繳。"
    ],
    "answer": 2,
    "explanation": "正確答案：經處分廢止執業登記者,其執業登記證不必收繳。",
    "mnemonic": "✅ 正確：經處分廢止執業登記者,其執業登記證不必收繳。"
  },
  {
    "id": "TM201",
    "category": "交通法規",
    "type": "multiple",
    "question": "因住院、出國等事由,計程車駕駛人執業登記證未能按時限參加年度查驗時,可持執業登記證原照及有關證明,向發證警察機關申請補辦審驗,但須在出院或回國後",
    "options": [
      "1個月內",
      "3個月內",
      "6個月內。"
    ],
    "answer": 1,
    "explanation": "正確答案：3個月內",
    "mnemonic": "✅ 正確：3個月內"
  },
  {
    "id": "TM202",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人執業登記管理辦法是依",
    "options": [
      "道路交通管理處罰條例",
      "汽車運輸業管理規則",
      "公路法規定訂定"
    ],
    "answer": 0,
    "explanation": "正確答案：道路交通管理處罰條例",
    "mnemonic": "✅ 正確：道路交通管理處罰條例"
  },
  {
    "id": "TM203",
    "category": "交通法規",
    "type": "multiple",
    "question": "依法汽車駕駛人以從事計程車駕駛為業者,應於執業前向",
    "options": [
      "駕籍地",
      "戶籍地",
      "執業地  直轄市、縣(市)警察局申請辦理執業登記,領有計程車駕駛人執業登記證及其副證,始得執業。"
    ],
    "answer": 2,
    "explanation": "正確答案：執業地  直轄市、縣(市)警察局申請辦理執業登記,領有計程車駕駛人執業登記證及其副證,始得執業。",
    "mnemonic": "✅ 正確：執業地  直轄市、縣(市)警察局申請辦理執業登記,領有計程車駕駛人執業登記證及其副證,始得執業。"
  },
  {
    "id": "TM204",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人初次申請辦理執業登記應",
    "options": [
      "測驗及格始得參加執業前講習",
      "先參加執業前講習再測驗",
      "依各縣市警察局規定參加執業前講習及測驗順序。"
    ],
    "answer": 0,
    "explanation": "正確答案：測驗及格始得參加執業前講習",
    "mnemonic": "✅ 正確：測驗及格始得參加執業前講習"
  },
  {
    "id": "TM205",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人申請辦理執業登記之測驗與執業前講習及在職講習區域之劃分,由",
    "options": [
      "交通部路政司",
      "公路總局",
      "內政部警政署  定之。"
    ],
    "answer": 2,
    "explanation": "正確答案：內政部警政署  定之。",
    "mnemonic": "✅ 正確：內政部警政署  定之。"
  },
  {
    "id": "TM206",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人申請辦理執業登記參加測驗及執業前講習時間合計為",
    "options": [
      "6小時",
      "8小時",
      "12小時。"
    ],
    "answer": 1,
    "explanation": "正確答案：8小時",
    "mnemonic": "✅ 正確：8小時"
  },
  {
    "id": "TM207",
    "category": "交通法規",
    "type": "multiple",
    "question": "下列何者為計程車駕駛人執業登記管理辦法所規定的執業事實?",
    "options": [
      "姓名、出生年月日、國民身分證統一編號",
      "職業駕駛執照",
      "經營個人計程車客運業。"
    ],
    "answer": 2,
    "explanation": "正確答案：經營個人計程車客運業。",
    "mnemonic": "✅ 正確：經營個人計程車客運業。"
  },
  {
    "id": "TM208",
    "category": "交通法規",
    "type": "multiple",
    "question": "",
    "options": [
      "3年內",
      "5年內",
      "6年內  曾於新執業地直轄市、縣(市)警察局辦理執業登記,於不同直轄市、縣(市)警察局轄區執業,免予參加地理環境測驗。"
    ],
    "answer": 1,
    "explanation": "正確答案：5年內",
    "mnemonic": "✅ 正確：5年內"
  },
  {
    "id": "TM209",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人停止執業,繳回執業登記證及其副證,逾保留期間內未申請恢復執業,欲在執業時",
    "options": [
      "應重新申請辦理執業登記",
      "申請恢復資格後執業",
      "向公路監理機關領回。"
    ],
    "answer": 0,
    "explanation": "正確答案：應重新申請辦理執業登記",
    "mnemonic": "✅ 正確：應重新申請辦理執業登記"
  },
  {
    "id": "TM210",
    "category": "交通法規",
    "type": "multiple",
    "question": "申請加入計程車運輸合作社為社員應具",
    "options": [
      "設籍組織區域內且持有有效職業駕駛執照者",
      "領有當地有效之營業小客車駕駛人執業登記或經查證已考取執業登記證尚未領證者",
      "以上皆是。"
    ],
    "answer": 2,
    "explanation": "正確答案：以上皆是。",
    "mnemonic": "✅ 正確：以上皆是。"
  },
  {
    "id": "TM211",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人新領或補發、換發執業登記證及其副證,或辦理執業登記事項異動後,距年度查驗期間未滿",
    "options": [
      "3個月",
      "半年",
      "1年 者,得於隔年再行辦理查驗。"
    ],
    "answer": 1,
    "explanation": "正確答案：半年",
    "mnemonic": "✅ 正確：半年"
  },
  {
    "id": "TM212",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人之職業駕駛執照已吊銷、註銷、換領普通駕駛執照或有其他喪失職業駕駛人資格之情事時,由",
    "options": [
      "車籍地之公路監理機關",
      "戶籍地之警察機關",
      "原發證之警察局 廢止其執業登記,並收繳執業登記證及其副證。"
    ],
    "answer": 2,
    "explanation": "正確答案：原發證之警察局 廢止其執業登記,並收繳執業登記證及其副證。",
    "mnemonic": "✅ 正確：原發證之警察局 廢止其執業登記,並收繳執業登記證及其副證。"
  },
  {
    "id": "TM213",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人有正當理由未能於期限內辦理執業登記證及其副證之查驗者,經補辦查驗後其年資",
    "options": [
      "視同連續,該段期間應予扣除",
      "視同連續,該段期間不扣除",
      "視同中斷。"
    ],
    "answer": 0,
    "explanation": "正確答案：視同連續,該段期間應予扣除",
    "mnemonic": "✅ 正確：視同連續,該段期間應予扣除"
  },
  {
    "id": "TM214",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人有下列何種情形,交通勤務警察或依法令執行交通稽查任務人員,除禁止其行駛外,應當場移置保管該汽車",
    "options": [
      "逾齡駕駛者",
      "牌照吊扣期間行駛者",
      "執業登記經依法廢止者。"
    ],
    "answer": 1,
    "explanation": "正確答案：牌照吊扣期間行駛者",
    "mnemonic": "✅ 正確：牌照吊扣期間行駛者"
  },
  {
    "id": "TM215",
    "category": "交通法規",
    "type": "multiple",
    "question": "依強制汽車責任保險法規定,該法未規定者,適用",
    "options": [
      "民法",
      "刑法",
      "保險法 之規定。"
    ],
    "answer": 2,
    "explanation": "正確答案：保險法 之規定。",
    "mnemonic": "✅ 正確：保險法 之規定。"
  },
  {
    "id": "TM216",
    "category": "交通法規",
    "type": "multiple",
    "question": "依強制汽車責任保險法規定,發生車禍對方車輛逃逸,可否申請理賠?",
    "options": [
      "可以",
      "不可以",
      "由保險公司認定。"
    ],
    "answer": 0,
    "explanation": "正確答案：可以",
    "mnemonic": "✅ 正確：可以"
  },
  {
    "id": "TM217",
    "category": "交通法規",
    "type": "multiple",
    "question": "依強制汽車責任保險法規定,因汽車交通事故致受害人傷害或死亡者,加害人無過失可否申請理賠?",
    "options": [
      "可以",
      "不可以",
      "由保險公司認定。"
    ],
    "answer": 0,
    "explanation": "正確答案：可以",
    "mnemonic": "✅ 正確：可以"
  },
  {
    "id": "TM218",
    "category": "交通法規",
    "type": "multiple",
    "question": "依強制汽車責任保險法規定,保險公司應於保險期間屆滿",
    "options": [
      "10日",
      "30日",
      "60日 前通知要保人續保。"
    ],
    "answer": 1,
    "explanation": "正確答案：30日",
    "mnemonic": "✅ 正確：30日"
  },
  {
    "id": "TM219",
    "category": "交通法規",
    "type": "multiple",
    "question": "依強制汽車責任保險法規定,應以",
    "options": [
      "駕駛人",
      "車輛所有人",
      "每一個別汽車  為單位向保險人申請訂立本保險契約。"
    ],
    "answer": 2,
    "explanation": "正確答案：每一個別汽車  為單位向保險人申請訂立本保險契約。",
    "mnemonic": "✅ 正確：每一個別汽車  為單位向保險人申請訂立本保險契約。"
  },
  {
    "id": "TM220",
    "category": "交通法規",
    "type": "multiple",
    "question": "依強制汽車責任保險法規定,強制汽車責任保險契約有效期間不滿30日不得發給",
    "options": [
      "執業登記證",
      "牌照",
      "以上皆是。"
    ],
    "answer": 1,
    "explanation": "正確答案：牌照",
    "mnemonic": "✅ 正確：牌照"
  },
  {
    "id": "TM221",
    "category": "交通法規",
    "type": "multiple",
    "question": "依公路法規定計程車牌照應依照該縣、市",
    "options": [
      "計程車車輛數",
      "計程車車行數",
      "人口 及使用道路面積成長比例發放。"
    ],
    "answer": 2,
    "explanation": "正確答案：人口 及使用道路面積成長比例發放。",
    "mnemonic": "✅ 正確：人口 及使用道路面積成長比例發放。"
  },
  {
    "id": "TM222",
    "category": "交通法規",
    "type": "multiple",
    "question": "申請個人經營計程車客運業應連續持有有效之營業小客車駕駛人執業登記證",
    "options": [
      "3年",
      "6年",
      "10年以上。"
    ],
    "answer": 1,
    "explanation": "正確答案：6年",
    "mnemonic": "✅ 正確：6年"
  },
  {
    "id": "TM223",
    "category": "交通法規",
    "type": "multiple",
    "question": "申請個人經營計程車客運業者",
    "options": [
      "得",
      "不得",
      "換車期間才可 受僱為其他汽車運輸業之駕駛人。"
    ],
    "answer": 1,
    "explanation": "正確答案：不得",
    "mnemonic": "✅ 正確：不得"
  },
  {
    "id": "TM224",
    "category": "交通法規",
    "type": "multiple",
    "question": "最近",
    "options": [
      "1年",
      "3年",
      "5年 內曾由計程車乘客提出申訴檢舉,並經公路、監理或警察機關查證屬實者,不准申辦個人經營計程車客運業登記。"
    ],
    "answer": 1,
    "explanation": "正確答案：3年",
    "mnemonic": "✅ 正確：3年"
  },
  {
    "id": "TM227",
    "category": "交通法規",
    "type": "multiple",
    "question": "曾犯偽造文書案經判決確定在假釋中",
    "options": [
      "可以",
      "不准",
      "可視情形 申辦個人經營計程車客運業登記。"
    ],
    "answer": 1,
    "explanation": "正確答案：不准",
    "mnemonic": "✅ 正確：不准"
  },
  {
    "id": "TM228",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車客運服務業依規定可接受",
    "options": [
      "計程車運輸合作社",
      "個人經營計程車客運業者",
      "一般駕駛人之委託辦理車輛牌照之請領、換發、撤銷、車輛檢驗及各種異動登記。"
    ],
    "answer": 1,
    "explanation": "正確答案：個人經營計程車客運業者",
    "mnemonic": "✅ 正確：個人經營計程車客運業者"
  },
  {
    "id": "TM229",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車客運服務業依規定",
    "options": [
      "可以",
      "不可以",
      "視情況評估  貸款予個人經營計程車客運業者購車或給予擔保分期付款購車。"
    ],
    "answer": 1,
    "explanation": "正確答案：不可以",
    "mnemonic": "✅ 正確：不可以"
  },
  {
    "id": "TM230",
    "category": "交通法規",
    "type": "multiple",
    "question": "個人經營計程車客運業者委託計程車客運服務業代辦業務時",
    "options": [
      "不得",
      "得",
      "應  申請於行車執照及牌照申請書上加註服務業者之名稱及地址。"
    ],
    "answer": 1,
    "explanation": "正確答案：得",
    "mnemonic": "✅ 正確：得"
  },
  {
    "id": "TM231",
    "category": "交通法規",
    "type": "multiple",
    "question": "委託計程車客運服務業代辦業務時,應依",
    "options": [
      "公路主管機關",
      "商業主管機關",
      "警察主管機關  規定之契約書範本簽訂契約。"
    ],
    "answer": 0,
    "explanation": "正確答案：公路主管機關",
    "mnemonic": "✅ 正確：公路主管機關"
  },
  {
    "id": "TM232",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車運輸業因管理及業務需要擬訂之各項章則,應報請該管",
    "options": [
      "公路主管機關",
      "商業主管機關",
      "警察主管機關  核准後實施。"
    ],
    "answer": 0,
    "explanation": "正確答案：公路主管機關",
    "mnemonic": "✅ 正確：公路主管機關"
  },
  {
    "id": "TM233",
    "category": "交通法規",
    "type": "multiple",
    "question": "個人經營計程車客運業者,應自購車輛,並",
    "options": [
      "以一車為限",
      "以二車為限",
      "沒有限制自購車數。"
    ],
    "answer": 0,
    "explanation": "正確答案：以一車為限",
    "mnemonic": "✅ 正確：以一車為限"
  },
  {
    "id": "TM234",
    "category": "交通法規",
    "type": "multiple",
    "question": "依汽車運輸業管理規則規定,個人經營計程車客運業者與欲申請輪替駕駛營業之駕駛人關係除配偶外,應為",
    "options": [
      "同戶直系血親",
      "同戶三等內親屬",
      "直系親屬。"
    ],
    "answer": 0,
    "explanation": "正確答案：同戶直系血親",
    "mnemonic": "✅ 正確：同戶直系血親"
  },
  {
    "id": "TM235",
    "category": "交通法規",
    "type": "multiple",
    "question": "依汽車運輸業管理規則規定,個人經營計程車客運業者,如因疾病或其他重要事故,本人不能駕駛營業",
    "options": [
      "得",
      "不得",
      "視情形 申請僱用其他人臨時替代駕駛。"
    ],
    "answer": 0,
    "explanation": "正確答案：得",
    "mnemonic": "✅ 正確：得"
  },
  {
    "id": "TM236",
    "category": "交通法規",
    "type": "multiple",
    "question": "依汽車運輸業管理規則規定,計程車運輸合作社社員",
    "options": [
      "得",
      "不得",
      "視情形 僱用其他人駕駛其車輛。"
    ],
    "answer": 1,
    "explanation": "正確答案：不得",
    "mnemonic": "✅ 正確：不得"
  },
  {
    "id": "TM237",
    "category": "交通法規",
    "type": "multiple",
    "question": "依汽車運輸業管理規則規定,凡取得個人經營計程車客運業牌照申領許可者,應在核發牌照或汽車運輸業營業執照",
    "options": [
      "前",
      "後",
      "同時    繳驗計程車駕駛人執業登記證。"
    ],
    "answer": 0,
    "explanation": "正確答案：前",
    "mnemonic": "✅ 正確：前"
  },
  {
    "id": "TM238",
    "category": "交通法規",
    "type": "multiple",
    "question": "依汽車運輸業管理規則規定,經營計程車客運業、計程車客運服務業者",
    "options": [
      "得",
      "不得",
      "可視需要申請個人經營計程車客運業。"
    ],
    "answer": 1,
    "explanation": "正確答案：不得",
    "mnemonic": "✅ 正確：不得"
  },
  {
    "id": "TM239",
    "category": "交通法規",
    "type": "multiple",
    "question": "依汽車運輸業管理規則規定,申請個人經營計程車客運業,持有大型車職業駕駛執照者",
    "options": [
      "必須換領小型車職業駕駛執照",
      "不必換領小型車職業駕駛執照",
      "無強制規定。"
    ],
    "answer": 0,
    "explanation": "正確答案：必須換領小型車職業駕駛執照",
    "mnemonic": "✅ 正確：必須換領小型車職業駕駛執照"
  },
  {
    "id": "TM240",
    "category": "交通法規",
    "type": "multiple",
    "question": "依汽車運輸業管理規則規定,計程車客運業由其駕駛人自備車輛參與經營者,應與駕駛人就有關",
    "options": [
      "車輛價格、分期付款",
      "強制保險事宜",
      "權利義務事項  訂定公平合理之書面契約。"
    ],
    "answer": 2,
    "explanation": "正確答案：權利義務事項  訂定公平合理之書面契約。",
    "mnemonic": "✅ 正確：權利義務事項  訂定公平合理之書面契約。"
  },
  {
    "id": "TM241",
    "category": "交通法規",
    "type": "multiple",
    "question": "依汽車運輸業管理規則規定,計程車客運業與駕駛人之爭議事件,先由",
    "options": [
      "公路監理機關",
      "雙方聘任律師",
      "雙方公、工會     會同社會公正人士調解。"
    ],
    "answer": 2,
    "explanation": "正確答案：雙方公、工會     會同社會公正人士調解。",
    "mnemonic": "✅ 正確：雙方公、工會     會同社會公正人士調解。"
  },
  {
    "id": "TM242",
    "category": "交通法規",
    "type": "multiple",
    "question": "依汽車運輸業管理規則規定,個人經營計程車客運業者,戶籍地如有遷移變動應向當地",
    "options": [
      "公路監理機關",
      "公路主管機關",
      "警察機關 報備。"
    ],
    "answer": 0,
    "explanation": "正確答案：公路監理機關",
    "mnemonic": "✅ 正確：公路監理機關"
  },
  {
    "id": "TM243",
    "category": "交通法規",
    "type": "multiple",
    "question": "依民用航空機場客運汽車管理辦法所指之優良職業汽車駕駛人是指依",
    "options": [
      "道路交通管理處罰條例",
      "道路交通安全規則",
      "促進道路交通安全獎勵辦法  第7條規定所選拔出之營業小客車駕駛人。"
    ],
    "answer": 2,
    "explanation": "正確答案：促進道路交通安全獎勵辦法  第7條規定所選拔出之營業小客車駕駛人。",
    "mnemonic": "✅ 正確：促進道路交通安全獎勵辦法  第7條規定所選拔出之營業小客車駕駛人。"
  },
  {
    "id": "TM244",
    "category": "交通法規",
    "type": "multiple",
    "question": "依民用航空機場客運汽車管理辦法規定,機場排班車輛標識漆應繪於",
    "options": [
      "後門兩側",
      "前門兩側",
      "後車窗明顯處。"
    ],
    "answer": 1,
    "explanation": "正確答案：前門兩側",
    "mnemonic": "✅ 正確：前門兩側"
  },
  {
    "id": "TM245",
    "category": "交通法規",
    "type": "multiple",
    "question": "依民用航空機場客運汽車管理辦法規定,排班計程車營運以",
    "options": [
      "車輛所有人",
      "車行老闆",
      "駕駛人為負責人。"
    ],
    "answer": 2,
    "explanation": "正確答案：駕駛人為負責人。",
    "mnemonic": "✅ 正確：駕駛人為負責人。"
  },
  {
    "id": "TM246",
    "category": "交通法規",
    "type": "multiple",
    "question": "依民用航空機場客運汽車管理辦法規定,排班計程車駕駛人分別取得不同機場排班登記證者,應於取得第二張機場排班登記證後",
    "options": [
      "7日內",
      "15日內",
      "30日內 ,主動繳回一張機場排班登記證予原發證單位。"
    ],
    "answer": 0,
    "explanation": "正確答案：7日內",
    "mnemonic": "✅ 正確：7日內"
  },
  {
    "id": "TM247",
    "category": "交通法規",
    "type": "multiple",
    "question": "依民用航空機場客運汽車管理辦法規定,計程車駕駛人經核准辦理人、車登記取得機場排班登記證後,因重要事故或疾病",
    "options": [
      "不得",
      "可以",
      "有條件申請代替、頂替或變更。"
    ],
    "answer": 0,
    "explanation": "正確答案：不得",
    "mnemonic": "✅ 正確：不得"
  },
  {
    "id": "TM248",
    "category": "交通法規",
    "type": "multiple",
    "question": "依民用航空機場客運汽車管理辦法規定,排班計程車營運如更換車輛,應以合格車輛向",
    "options": [
      "公路監理機關",
      "登記證核發警察機關",
      "航空警察局  申辦。"
    ],
    "answer": 2,
    "explanation": "正確答案：航空警察局  申辦。",
    "mnemonic": "✅ 正確：航空警察局  申辦。"
  },
  {
    "id": "TM249",
    "category": "交通法規",
    "type": "multiple",
    "question": "欲登記為桃園國際機場排班計程車,車齡自汽車出廠年月之次月1日起算,依規定須在",
    "options": [
      "3年內",
      "4年內",
      "5年內。"
    ],
    "answer": 1,
    "explanation": "正確答案：4年內",
    "mnemonic": "✅ 正確：4年內"
  },
  {
    "id": "TM250",
    "category": "交通法規",
    "type": "multiple",
    "question": "欲登記為桃園國際機場排班計程車,排氣量依規定須在",
    "options": [
      "1,800",
      "1,900",
      "2,000 立方公分以上。"
    ],
    "answer": 1,
    "explanation": "正確答案：1,900",
    "mnemonic": "✅ 正確：1,900"
  },
  {
    "id": "TM251",
    "category": "交通法規",
    "type": "multiple",
    "question": "桃園國際機場排班計程車機場之排班登記證之有效期間為",
    "options": [
      "4年",
      "3年",
      "2年。"
    ],
    "answer": 1,
    "explanation": "正確答案：3年",
    "mnemonic": "✅ 正確：3年"
  },
  {
    "id": "TM252",
    "category": "交通法規",
    "type": "multiple",
    "question": "依民用航空機場客運汽車管理辦法規定,一般計程車駕駛人申請接送親屬,僅限駕駛人及其配偶之",
    "options": [
      "二親等內",
      "三親等內",
      "五親等內。"
    ],
    "answer": 2,
    "explanation": "正確答案：五親等內。",
    "mnemonic": "✅ 正確：五親等內。"
  },
  {
    "id": "TM253",
    "category": "交通法規",
    "type": "multiple",
    "question": "依民用航空機場客運汽車管理辦法規定,一般計程車駕駛人經核准接送親屬應於",
    "options": [
      "停車場內",
      "機場大門",
      "巡迴計程車候客處 接送。"
    ],
    "answer": 0,
    "explanation": "正確答案：停車場內",
    "mnemonic": "✅ 正確：停車場內"
  },
  {
    "id": "TM254",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車客運業在臺北、高雄機場營運,巡迴計程車載客駛進機場在指定下客處下客後",
    "options": [
      "得",
      "不得",
      "無明文之規定可否   停留候客。"
    ],
    "answer": 1,
    "explanation": "正確答案：不得",
    "mnemonic": "✅ 正確：不得"
  },
  {
    "id": "TM255",
    "category": "交通法規",
    "type": "multiple",
    "question": "依民用航空機場客運汽車管理辦法規定，欲登記為臺北、高雄機場排班計程車,車齡自汽車出廠年月之次月1日起算,依規定須在",
    "options": [
      "4年內",
      "5年內",
      "6年內。"
    ],
    "answer": 2,
    "explanation": "正確答案：6年內。",
    "mnemonic": "✅ 正確：6年內。"
  },
  {
    "id": "TM256",
    "category": "交通法規",
    "type": "multiple",
    "question": "依民用航空機場客運汽車管理辦法規定，登記為臺北、高雄機場排班計程車,排氣量,依規定須在",
    "options": [
      "1,450",
      "1,500",
      "1,750 立方公分以上。"
    ],
    "answer": 2,
    "explanation": "正確答案：1,750 立方公分以上。",
    "mnemonic": "✅ 正確：1,750 立方公分以上。"
  },
  {
    "id": "TM257",
    "category": "交通法規",
    "type": "multiple",
    "question": "個人經營計程車客運業者辦理購車貸款申請及動產擔保之登記,依計程車客運服務業申請核准經營辦法規定",
    "options": [
      "可委託",
      "不可委託",
      "應委託   計程車客運服務業辦理。"
    ],
    "answer": 0,
    "explanation": "正確答案：可委託",
    "mnemonic": "✅ 正確：可委託"
  },
  {
    "id": "TM258",
    "category": "交通法規",
    "type": "multiple",
    "question": "依計程車客運服務業申請核准經營辦法規定,計程車客運服務業對受託服務之車輛發生行車事故時,應協助或代為處理,其",
    "options": [
      "民事賠償",
      "刑事責任",
      "以上皆是  概由委託人承擔。"
    ],
    "answer": 2,
    "explanation": "正確答案：以上皆是  概由委託人承擔。",
    "mnemonic": "✅ 正確：以上皆是  概由委託人承擔。"
  },
  {
    "id": "TM259",
    "category": "交通法規",
    "type": "multiple",
    "question": "依計程車駕駛人執業登記管理辦法規定,汽車駕駛人申請辦理執業登記,應參加測驗科成績",
    "options": [
      "平均70分以上",
      "均達70分以上",
      "平均60分以上為及格。"
    ],
    "answer": 1,
    "explanation": "正確答案：均達70分以上",
    "mnemonic": "✅ 正確：均達70分以上"
  },
  {
    "id": "TM260",
    "category": "交通法規",
    "type": "multiple",
    "question": "依計程車駕駛人執業登記管理辦法規定,計程車駕駛人於不同直轄市、縣(市)警察局轄區執業有何種情形,免予參加地理環境測驗",
    "options": [
      "於測驗講習區域劃分前,在同一營業區域內之執業地異動",
      "於測驗講習區域劃分後,曾在同一測驗講習區域內參加測驗及執業",
      "以上皆是。"
    ],
    "answer": 2,
    "explanation": "正確答案：以上皆是。",
    "mnemonic": "✅ 正確：以上皆是。"
  },
  {
    "id": "TM261",
    "category": "交通法規",
    "type": "multiple",
    "question": "依計程車駕駛人執業登記管理辦法規定,計程車駕駛人於不同直轄市、縣(市)警察局轄區執業幾年內曾在新執業地警察局辦理執業登記,免予參加地理環境測驗",
    "options": [
      "5年",
      "6年",
      "10年。"
    ],
    "answer": 0,
    "explanation": "正確答案：5年",
    "mnemonic": "✅ 正確：5年"
  },
  {
    "id": "TM262",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人執業登記證因逾期查驗超過6個月以上被廢止執業登記,未滿多久不得辦理執業登記",
    "options": [
      "6個月",
      "1年",
      "2年。"
    ],
    "answer": 1,
    "explanation": "正確答案：1年",
    "mnemonic": "✅ 正確：1年"
  },
  {
    "id": "TM263",
    "category": "交通法規",
    "type": "multiple",
    "question": "下列何者非計程車駕駛人執業登記管理辦法規定之執業事實",
    "options": [
      "受僱於計程車客運業",
      "經營個人計程車客運業",
      "個人姓名變更。"
    ],
    "answer": 2,
    "explanation": "正確答案：個人姓名變更。",
    "mnemonic": "✅ 正確：個人姓名變更。"
  },
  {
    "id": "TM264",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人有正當理由未能於期限內辦理執業登記證換發者,經換發後,該段期間執業年資",
    "options": [
      "視為中斷",
      "不予扣除",
      "應予扣除。"
    ],
    "answer": 2,
    "explanation": "正確答案：應予扣除。",
    "mnemonic": "✅ 正確：應予扣除。"
  },
  {
    "id": "TM265",
    "category": "交通法規",
    "type": "multiple",
    "question": "依計程車運輸合作社設置管理辦法規定,計程車運輸合作社之經管、管理,違反規定者,依",
    "options": [
      "合作社法",
      "公路法",
      "以上皆是 規定處罰。"
    ],
    "answer": 2,
    "explanation": "正確答案：以上皆是 規定處罰。",
    "mnemonic": "✅ 正確：以上皆是 規定處罰。"
  },
  {
    "id": "TM266",
    "category": "交通法規",
    "type": "multiple",
    "question": "依計程車運輸合作社設置管理辦法規定,社員退出合作社或喪失社員資格時,該個人之汽車運輸業營業執照及牌照依應",
    "options": [
      "汽車運輸業管理規則",
      "道路交通管理處罰條例",
      "公路法 之規定予以註銷。"
    ],
    "answer": 0,
    "explanation": "正確答案：汽車運輸業管理規則",
    "mnemonic": "✅ 正確：汽車運輸業管理規則"
  },
  {
    "id": "TM267",
    "category": "交通法規",
    "type": "multiple",
    "question": "依計程車運輸合作社設置管理辦法規定,計程車運輸合作社之營運,不得有",
    "options": [
      "辦理社員福利互助業務",
      "協辦社員車輛貸款及動產擔保之登記",
      "以上皆非之行為。"
    ],
    "answer": 2,
    "explanation": "正確答案：以上皆非之行為。",
    "mnemonic": "✅ 正確：以上皆非之行為。"
  },
  {
    "id": "TM268",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人,於鐵路、公路車站或其他交通頻繁處所,違規攬客營運,妨害交通秩序者,處新臺幣",
    "options": [
      "1500元以上3000元以下",
      "1200元以上2400元以下",
      "1500元 罰鍰。"
    ],
    "answer": 0,
    "explanation": "正確答案：1500元以上3000元以下",
    "mnemonic": "✅ 正確：1500元以上3000元以下"
  },
  {
    "id": "TM269",
    "category": "交通法規",
    "type": "multiple",
    "question": "發生交通事故之車輛機件及車上痕跡證據尚須檢驗、鑑定或查證者",
    "options": [
      "警察機關",
      "消防機關",
      "地方法院 得暫時扣留處理。"
    ],
    "answer": 0,
    "explanation": "正確答案：警察機關",
    "mnemonic": "✅ 正確：警察機關"
  },
  {
    "id": "TM270",
    "category": "交通法規",
    "type": "multiple",
    "question": "發生道路交通事故時,不可任意移動下列何者?",
    "options": [
      "肇事車輛",
      "現場痕跡證據",
      "以上皆是。"
    ],
    "answer": 2,
    "explanation": "正確答案：以上皆是。",
    "mnemonic": "✅ 正確：以上皆是。"
  },
  {
    "id": "TM271",
    "category": "交通法規",
    "type": "multiple",
    "question": "計程車駕駛人,任意拒載乘客者,依",
    "options": [
      "公路法",
      "道路交通管理處罰條例",
      "以上皆非  處以罰鍰。"
    ],
    "answer": 1,
    "explanation": "正確答案：道路交通管理處罰條例",
    "mnemonic": "✅ 正確：道路交通管理處罰條例"
  },
  {
    "id": "TM272",
    "category": "交通法規",
    "type": "multiple",
    "question": "在正常天候狀況下,小型車行駛於高速公路或快速公路,行車速度為90公里前後兩車間需要保持多少公尺的行車安全距離?",
    "options": [
      "35公尺",
      "40公尺",
      "45公尺。"
    ],
    "answer": 2,
    "explanation": "正確答案：45公尺。",
    "mnemonic": "📏 距離：45公尺。"
  },
  {
    "id": "TM273",
    "category": "交通法規",
    "type": "multiple",
    "question": "在高速公路最高速限每小時90公里以上之路段,行駛速率低於每小時多少公里之較慢速小型車應行駛於外側車道,並得暫時利用緊臨外側車道之車道超越前車",
    "options": [
      "60公里",
      "70公里",
      "80公里。"
    ],
    "answer": 2,
    "explanation": "正確答案：80公里。",
    "mnemonic": "📍 記路段：80公里。"
  },
  {
    "id": "TM274",
    "category": "交通法規",
    "type": "multiple",
    "question": "在快速公路最高速限每小時80公里以上之路段,行駛速率低於每小時多少公里之較慢速小型車,應行駛於外側車道,並得暫時利用緊臨外側車道之車道超越前車?",
    "options": [
      "60公里",
      "70公里",
      "80公里。"
    ],
    "answer": 1,
    "explanation": "正確答案：70公里",
    "mnemonic": "📍 記路段：70公里"
  },
  {
    "id": "TM275",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車行駛高速公路及快速公路,車輛行駛於設有爬坡道之長陡坡路段,其時速低於最低速限時,除有特殊狀況外,應行駛何車道,並禁止變換車道?",
    "options": [
      "外側車道",
      "中線車道",
      "爬坡道。"
    ],
    "answer": 2,
    "explanation": "正確答案：爬坡道。",
    "mnemonic": "📍 記路段：爬坡道。"
  },
  {
    "id": "TM276",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車行駛高速公路或快速公路,下列何者為是?",
    "options": [
      "禁止車道倒車",
      "禁止逆向行駛",
      "以上皆是。"
    ],
    "answer": 2,
    "explanation": "正確答案：以上皆是。",
    "mnemonic": "✅ 正確：以上皆是。"
  },
  {
    "id": "TM277",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車行駛高速公路或快速公路,下列何者為非?",
    "options": [
      "禁行路肩",
      "禁止超車",
      "禁止利用路肩倒車。"
    ],
    "answer": 1,
    "explanation": "正確答案：禁止超車",
    "mnemonic": "✅ 正確：禁止超車"
  },
  {
    "id": "TM278",
    "category": "交通法規",
    "type": "multiple",
    "question": "車輛夜間行車同向前方多少公尺內有車輛行駛,不得使用遠光燈?",
    "options": [
      "80公尺",
      "90公尺",
      "100公尺。"
    ],
    "answer": 2,
    "explanation": "正確答案：100公尺。",
    "mnemonic": "📏 距離：100公尺。"
  },
  {
    "id": "TM279",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車行駛高速公路或快速公路,除於規定之停車處外,不得在何處停車?",
    "options": [
      "路肩及路肩外",
      "隧道內",
      "以上皆是。"
    ],
    "answer": 2,
    "explanation": "正確答案：以上皆是。",
    "mnemonic": "✅ 正確：以上皆是。"
  },
  {
    "id": "TM280",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車行駛高速公路或快速公路前,應妥為檢查車輛不得有下列情形?",
    "options": [
      "缺水、缺電",
      "缺燃料",
      "以上皆是。"
    ],
    "answer": 2,
    "explanation": "正確答案：以上皆是。",
    "mnemonic": "✅ 正確：以上皆是。"
  },
  {
    "id": "TM282",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車行駛高速公路或快速公路途中,因機件故障停於路肩上待援。應在故障車輛後方多少公尺處設置車輛故障標誌警示?",
    "options": [
      "50公尺至100公尺",
      "100公尺至200公尺",
      "200公尺至300公尺。"
    ],
    "answer": 0,
    "explanation": "正確答案：50公尺至100公尺",
    "mnemonic": "📏 距離：50公尺至100公尺"
  },
  {
    "id": "TM283",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車行駛高速公路或快速公路途中,因機件故障無法滑離車道時,除顯示危險警告燈外,應在故障車輛後方多少公尺處設置車輛故障標誌警示?",
    "options": [
      "50公尺",
      "100公尺",
      "150公尺。"
    ],
    "answer": 1,
    "explanation": "正確答案：100公尺",
    "mnemonic": "📏 距離：100公尺"
  },
  {
    "id": "TM284",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車行駛高速公路或快速公路於長度4公里以上或經管理機關公告之隧道,應保持多少公尺以上之行車安全距離?",
    "options": [
      "30公尺",
      "40公尺",
      "50公尺。"
    ],
    "answer": 2,
    "explanation": "正確答案：50公尺。",
    "mnemonic": "📏 距離：50公尺。"
  },
  {
    "id": "TM285",
    "category": "交通法規",
    "type": "multiple",
    "question": "標線線型為白色倒三角形、表示何種意義?",
    "options": [
      "讓路線",
      "車種專用車道標線",
      "方向指示標線。"
    ],
    "answer": 0,
    "explanation": "正確答案：讓路線",
    "mnemonic": "✅ 正確：讓路線"
  },
  {
    "id": "TM286",
    "category": "交通法規",
    "type": "multiple",
    "question": "標線為白色菱形劃設於車道,表示何種意義?",
    "options": [
      "讓路線",
      "車種專用車道標線",
      "指向線。"
    ],
    "answer": 1,
    "explanation": "正確答案：車種專用車道標線",
    "mnemonic": "✅ 正確：車種專用車道標線"
  },
  {
    "id": "TM287",
    "category": "交通法規",
    "type": "multiple",
    "question": "車輛停放線,用以指示車輛駕駛人停放車輛之位置與範圍,地面繪製有身心障礙者圖案,表示何種意義?",
    "options": [
      "救護車專用停車位",
      "身心障礙者專用停車位",
      "警備車專用停車位。"
    ],
    "answer": 1,
    "explanation": "正確答案：身心障礙者專用停車位",
    "mnemonic": "✅ 正確：身心障礙者專用停車位"
  },
  {
    "id": "TM288",
    "category": "交通法規",
    "type": "multiple",
    "question": "閃光號誌之路口,東西向為閃光黃燈、南北向為閃光紅燈,以路權法則區分路權,應何者為優先",
    "options": [
      "沒有規定",
      "東西向車輛",
      "南北向車輛。"
    ],
    "answer": 1,
    "explanation": "正確答案：東西向車輛",
    "mnemonic": "✅ 正確：東西向車輛"
  },
  {
    "id": "TM289",
    "category": "交通法規",
    "type": "multiple",
    "question": "標線依其型態分類,其雙白實線是",
    "options": [
      "設於路側者,用以禁止停車;設於中央分向島兩側者,用以分隔對向車流",
      "設於路段中,用以分隔同向車道,並禁止變換車道",
      "設於路段中,用以分隔對向車道,並雙向禁止超車、跨越或迴轉。"
    ],
    "answer": 1,
    "explanation": "正確答案：設於路段中,用以分隔同向車道,並禁止變換車道",
    "mnemonic": "✅ 正確：設於路段中,用以分隔同向車道,並禁止變換車道"
  },
  {
    "id": "TM290",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人參加執業登記測驗及格,無故未依指定日期參加執業前講習者",
    "options": [
      "保留資格3個月",
      "保留資格6個月",
      "應重新辦理執業登記。"
    ],
    "answer": 2,
    "explanation": "正確答案：應重新辦理執業登記。",
    "mnemonic": "✅ 正確：應重新辦理執業登記。"
  },
  {
    "id": "TM291",
    "category": "交通法規",
    "type": "multiple",
    "question": "汽車駕駛人借用或影印他人執業登記證將照片或姓名更改後使用者,依",
    "options": [
      "依公路法處罰",
      "依社會秩序維護法處罰",
      "依刑法偽造文書罪 移送法辦。"
    ],
    "answer": 2,
    "explanation": "正確答案：依刑法偽造文書罪 移送法辦。",
    "mnemonic": "✅ 正確：依刑法偽造文書罪 移送法辦。"
  },
  {
    "id": "TM292",
    "category": "交通法規",
    "type": "multiple",
    "question": "標線依其型態分類,其雙黃實線是",
    "options": [
      "設於路側者,用以禁止停車;設於中央分向島兩側者,用以分隔對向車流",
      "設於路段中,用以分隔同向車道,並禁止變換車道",
      "設於路段中,用以分隔對向車道,並雙向禁止超車、跨越或迴轉。"
    ],
    "answer": 2,
    "explanation": "正確答案：設於路段中,用以分隔對向車道,並雙向禁止超車、跨越或迴轉。",
    "mnemonic": "✅ 正確：設於路段中,用以分隔對向車道,並雙向禁止超車、跨越或迴轉。"
  },
  {
    "id": "TM293",
    "category": "交通法規",
    "type": "multiple",
    "question": "依據計程車駕駛人執業登記管理辦法，對計程車駕駛人實施之在職講習，得於何時辦理",
    "options": [
      "所轄警察局自行公告",
      "換證",
      "不定期。"
    ],
    "answer": 1,
    "explanation": "正確答案：換證",
    "mnemonic": "✅ 正確：換證"
  },
  {
    "id": "GL1",
    "category": "地理環境",
    "type": "truefalse",
    "question": "臺灣桃園地方法院位於桃園區法治路上。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL2",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市政府交通事件裁決處桃園區工作站【桃園監理站】位於桃園區介新街。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL3",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市政府警察局桃園分局位於桃園區永安路上。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL4",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園景福宮,俗稱桃園大廟位於桃園區博愛路上。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL5",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市政府法務局桃園區調解委員會位於縣府路上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL6",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市桃園區建國路與復興路交會。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL7",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市桃園區復興路與秀山路交會。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL8",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市桃園區國際路二段與中山路交會。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL9",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市桃園區莊敬路二段與寶慶路交會。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL10",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市桃園區大興西路一段與大有路交會。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL11",
    "category": "地理環境",
    "type": "truefalse",
    "question": "交通部公路總局新竹區監理所【中壢監理站】位於中壢區延平路上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL12",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市中壢區戶政事務所【本所】位於溪洲街。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL13",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市中壢區中壢仁海宮位於元化路上。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL14",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市中壢區威尼斯影城位於九和一街上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL15",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市政府警察局中壢分局位於延平路上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL16",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市中壢區中山東路一段與龍岡路三段交會。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL17",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市中壢區高鐵南路三段與中豐北路二段交會。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL18",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市中壢區龍岡清真寺位於龍平路上。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL19",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市中壢區Xpark八景島水族館位於春德路上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL20",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市中壢區自強一路與文化路交會。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL21",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市政府警察局平鎮分局位於平鎮區大連街上。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL22",
    "category": "地理環境",
    "type": "truefalse",
    "question": "平鎮褒忠祠(義民廟)位於平鎮區復旦路二段上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL23",
    "category": "地理環境",
    "type": "truefalse",
    "question": "國立臺北商業大學平鎮校區位於桃園市平鎮區金陵路上。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL24",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市平鎮區公所位於振興路段上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL25",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市平鎮區忠貞新村文化園區位於中正路上。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL26",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市平鎮區東豐路與南豐路交會。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL27",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市平鎮區戶政事務所位於振興路上。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL28",
    "category": "地理環境",
    "type": "truefalse",
    "question": "國防部北部地方軍事法院位於桃園市八德區興豐路段上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL29",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市平鎮區龍南路與平東路交會。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL30",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市八德區大湳公有零售市場位於信義街、四維路段上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL31",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市八德區八德三元宮位於中正路段上。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL32",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市兒童美術館位於八德區大興路上。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL33",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市政府八德區戶政事務所位於八德區興豐路上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL34",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市八德區龍南路與霄裡路交會。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL35",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市八德區豐田路與建德路交會。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL36",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市政府警察局八德分局位於八德區興豐路上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL37",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市政府警察局楊梅分局位於楊梅區中山路上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL38",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市楊梅區富岡老街位於中山路上。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL39",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市楊梅區戶政事務所位於老莊路。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL40",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市私立脊髓損傷潛能發展中心位於楊梅區快速路五段上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL41",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市楊梅區幼獅路與青年路交會。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL42",
    "category": "地理環境",
    "type": "truefalse",
    "question": "埔心牧場位於桃園市楊梅區幼獅路一段上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL43",
    "category": "地理環境",
    "type": "truefalse",
    "question": "好市多COSTCO桃園南崁店位於桃園市蘆竹區中正北路。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL44",
    "category": "地理環境",
    "type": "truefalse",
    "question": "長流當代美術館(桃園館)位於桃園市蘆竹區中正路上。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL45",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市蘆竹區卡司‧蒂菈樂園(金格觀光工廠)位於大竹路上。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL46",
    "category": "地理環境",
    "type": "truefalse",
    "question": "義美食品觀光工廠位於桃園市蘆竹區南工路一段。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL47",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市蘆竹區海湖北路與海山中街交會。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL48",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市政府警察局蘆竹分局位於蘆竹區南崁路上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL49",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市龜山區壽山巖觀音寺位於萬壽路二段上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL50",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市政府警察局龜山分局位於龜山區自強南路上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL51",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市龜山區南僑桃園觀光體驗工廠位於興邦路段上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL52",
    "category": "地理環境",
    "type": "truefalse",
    "question": "台灣菸酒股份有限公司桃園酒廠位於龜山區文化一路段上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL53",
    "category": "地理環境",
    "type": "truefalse",
    "question": "國立體育大學位於桃園市龜山區振興路上。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL54",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市龜山區文化一路與文化二路交會。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL55",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市桃園區虎頭山環保公園位於三民路上。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL56",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市桃園區統領廣場位於中山路上。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL57",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市立圖書館龍潭分館暨鄧雨賢台灣音樂紀念館位於中興路上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL58",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市三坑自然生態公園位於龍潭區。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL59",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市龍潭區龍潭觀光大池位於東龍路段上。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL60",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市政府警察局龍潭分局位於龍潭區干城路上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL61",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市龍潭區中正路與神龍路交會。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL62",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市大溪區蓮座山觀音寺位於瑞安路二段上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL63",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市政府警察局大溪分局位於大溪區信義路上。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL64",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市大溪區石門水庫位於環湖路一段上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL65",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市大溪區大鶯路與員林路一段交會。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL66",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市桃園區戶政事務所位於龍安街上。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL67",
    "category": "地理環境",
    "type": "truefalse",
    "question": "臺灣桃園國際機場位於大園區航站南路段上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL68",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市政府警察局大園分局位於大園區中正路。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL69",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市大園區竹圍漁港位於海港路。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL70",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市大園區國際路二段與竹圍路交會。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL71",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市觀音區草漯沙丘觀音展示館位於中山路上。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL72",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市觀音區白沙岬燈塔位於新坡下路段上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL73",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市觀音區觀音區公所位於觀新路上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL74",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市觀音區中山路與甘泉街交會。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL75",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市桃園區公所位於桃園區中山路。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL76",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市新屋區新屋綠色走廊位於濱海林蔭大道。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL77",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市新屋區中正路與忠孝街交會。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL78",
    "category": "地理環境",
    "type": "truefalse",
    "question": "角板山行館風景區(蔣公行館)位於桃園市復興區中正路段上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GL79",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市復興區衛生所位於復興區中山路上。",
    "answer": false,
    "explanation": "該地點實際位置不同。",
    "mnemonic": "📍 實際位置錯誤"
  },
  {
    "id": "GL80",
    "category": "地理環境",
    "type": "truefalse",
    "question": "桃園市立圖書館總館位於桃園區南平路上。",
    "answer": true,
    "explanation": "地理位置正確。",
    "mnemonic": "📍 位置正確"
  },
  {
    "id": "GM1",
    "category": "地理環境",
    "type": "multiple",
    "question": "桃園市龜山區公所位於何路段?",
    "options": [
      "忠誠街",
      "中山街",
      "大成街。環球購物中心桃園A8位於何路段?"
    ],
    "answer": 0,
    "explanation": "正確答案：忠誠街",
    "mnemonic": "📍 記路段：忠誠街"
  },
  {
    "id": "GM4",
    "category": "地理環境",
    "type": "multiple",
    "question": "尊爵大飯店位於桃園區何路段?",
    "options": [
      "莊敬路一段",
      "莊敬路二段",
      "中正路。"
    ],
    "answer": 0,
    "explanation": "正確答案：莊敬路一段",
    "mnemonic": "📍 記路段：莊敬路一段"
  },
  {
    "id": "GM5",
    "category": "地理環境",
    "type": "multiple",
    "question": "桃園市政府警察局位於桃園區何路段?",
    "options": [
      "中山路",
      "中正路",
      "縣府路。"
    ],
    "answer": 2,
    "explanation": "正確答案：縣府路。",
    "mnemonic": "📍 記路段：縣府路。"
  },
  {
    "id": "GM6",
    "category": "地理環境",
    "type": "multiple",
    "question": "蘆竹區公所位於蘆竹區何路段?",
    "options": [
      "南上路",
      "南崁路",
      "中正路。"
    ],
    "answer": 1,
    "explanation": "正確答案：南崁路",
    "mnemonic": "📍 記路段：南崁路"
  },
  {
    "id": "GM7",
    "category": "地理環境",
    "type": "multiple",
    "question": "蘆竹區戶政事務所位於何路段?",
    "options": [
      "長安路",
      "南山路",
      "內溪路。"
    ],
    "answer": 0,
    "explanation": "正確答案：長安路",
    "mnemonic": "📍 記路段：長安路"
  },
  {
    "id": "GM8",
    "category": "地理環境",
    "type": "multiple",
    "question": "開南大學位於蘆竹區何路段?",
    "options": [
      "中正路",
      "開南路",
      "民族路。"
    ],
    "answer": 1,
    "explanation": "正確答案：開南路",
    "mnemonic": "📍 記路段：開南路"
  },
  {
    "id": "GM9",
    "category": "地理環境",
    "type": "multiple",
    "question": "中壢拖吊保管場位於中壢區何路段?",
    "options": [
      "民權路",
      "民權路二段",
      "民權路三段。"
    ],
    "answer": 2,
    "explanation": "正確答案：民權路三段。",
    "mnemonic": "📍 記路段：民權路三段。"
  },
  {
    "id": "GM10",
    "category": "地理環境",
    "type": "multiple",
    "question": "樂天桃園棒球場位於中壢區何路段?",
    "options": [
      "高鐵南路三段",
      "領航北路一段",
      "中豐北路二段。"
    ],
    "answer": 1,
    "explanation": "正確答案：領航北路一段",
    "mnemonic": "📍 記路段：領航北路一段"
  },
  {
    "id": "GM11",
    "category": "地理環境",
    "type": "multiple",
    "question": "中壢火車站位於中壢區何路段?",
    "options": [
      "中正路",
      "中山路",
      "中和路。"
    ],
    "answer": 2,
    "explanation": "正確答案：中和路。",
    "mnemonic": "📍 記路段：中和路。"
  },
  {
    "id": "GM12",
    "category": "地理環境",
    "type": "multiple",
    "question": "臺灣高鐵桃園車站位於中壢區何路段?",
    "options": [
      "高鐵北路一段",
      "高鐵南路一段",
      "高鐵站前西路一段。"
    ],
    "answer": 0,
    "explanation": "正確答案：高鐵北路一段",
    "mnemonic": "📍 記路段：高鐵北路一段"
  },
  {
    "id": "GM13",
    "category": "地理環境",
    "type": "multiple",
    "question": "中壢觀光夜市位於中壢區何路段?",
    "options": [
      "明德路",
      "三光路",
      "新明路。"
    ],
    "answer": 2,
    "explanation": "正確答案：新明路。",
    "mnemonic": "📍 記路段：新明路。"
  },
  {
    "id": "GM14",
    "category": "地理環境",
    "type": "multiple",
    "question": "桃園市政府交通事件裁決處位於中壢區何路段?",
    "options": [
      "強國路",
      "富國街",
      "榮民路。"
    ],
    "answer": 0,
    "explanation": "正確答案：強國路",
    "mnemonic": "📍 記路段：強國路"
  },
  {
    "id": "GM15",
    "category": "地理環境",
    "type": "multiple",
    "question": "郭元益糕餅博物館位於楊梅區何路段?",
    "options": [
      "高獅路",
      "青年路",
      "高青路。"
    ],
    "answer": 1,
    "explanation": "正確答案：青年路",
    "mnemonic": "📍 記路段：青年路"
  },
  {
    "id": "GM16",
    "category": "地理環境",
    "type": "multiple",
    "question": "內壢火車站位於中壢區何路段?",
    "options": [
      "中華路一段",
      "中華路二段",
      "中華路三段。"
    ],
    "answer": 0,
    "explanation": "正確答案：中華路一段",
    "mnemonic": "📍 記路段：中華路一段"
  },
  {
    "id": "GM17",
    "category": "地理環境",
    "type": "multiple",
    "question": "中壢天晟醫院位於中壢區何路段?",
    "options": [
      "普義路",
      "延平路",
      "元化路。"
    ],
    "answer": 1,
    "explanation": "正確答案：延平路",
    "mnemonic": "📍 記路段：延平路"
  },
  {
    "id": "GM18",
    "category": "地理環境",
    "type": "multiple",
    "question": "衛生福利部中央健康保險署北區業務組位於中壢區何路段?",
    "options": [
      "中山東路一段",
      "中山東路二段",
      "中山東路三段。"
    ],
    "answer": 2,
    "explanation": "正確答案：中山東路三段。",
    "mnemonic": "📍 記路段：中山東路三段。"
  },
  {
    "id": "GM19",
    "category": "地理環境",
    "type": "multiple",
    "question": "八德呂宅著存堂位於八德區何路段?",
    "options": [
      "興豐路",
      "建德路",
      "中正路。"
    ],
    "answer": 1,
    "explanation": "正確答案：建德路",
    "mnemonic": "📍 記路段：建德路"
  },
  {
    "id": "GM20",
    "category": "地理環境",
    "type": "multiple",
    "question": "中壢長榮醫院位於中壢區何路段?",
    "options": [
      "莊敬路",
      "普騰街",
      "環中東路。"
    ],
    "answer": 2,
    "explanation": "正確答案：環中東路。",
    "mnemonic": "📍 記路段：環中東路。"
  },
  {
    "id": "GM21",
    "category": "地理環境",
    "type": "multiple",
    "question": "八塊厝民俗藝術村位於八德區何路段?",
    "options": [
      "重慶街",
      "和平路",
      "建國路。"
    ],
    "answer": 0,
    "explanation": "正確答案：重慶街",
    "mnemonic": "📍 記路段：重慶街"
  },
  {
    "id": "GM22",
    "category": "地理環境",
    "type": "multiple",
    "question": "1895乙未保台紀念公園位於平鎮區何路段?",
    "options": [
      "延平路二段",
      "廣泰路",
      "復旦路二段。"
    ],
    "answer": 2,
    "explanation": "正確答案：復旦路二段。",
    "mnemonic": "📍 記路段：復旦路二段。"
  },
  {
    "id": "GM23",
    "category": "地理環境",
    "type": "multiple",
    "question": "中華民國陸軍後勤訓練中心位於平鎮區何路段?",
    "options": [
      "中豐路山頂段",
      "中豐路莊敬段",
      "中豐路南勢二段。"
    ],
    "answer": 0,
    "explanation": "正確答案：中豐路山頂段",
    "mnemonic": "📍 記路段：中豐路山頂段"
  },
  {
    "id": "GM24",
    "category": "地理環境",
    "type": "multiple",
    "question": "中華民國陸軍通信電子資訊訓練中心位於平鎮區何路段?",
    "options": [
      "中豐路莊敬段",
      "中豐路山頂段",
      "中豐路南勢二段。"
    ],
    "answer": 1,
    "explanation": "正確答案：中豐路山頂段",
    "mnemonic": "📍 記路段：中豐路山頂段"
  },
  {
    "id": "GM25",
    "category": "地理環境",
    "type": "multiple",
    "question": "國防大學位於八德區何路段?",
    "options": [
      "興豐路",
      "榮興路",
      "大興路。"
    ],
    "answer": 0,
    "explanation": "正確答案：興豐路",
    "mnemonic": "📍 記路段：興豐路"
  },
  {
    "id": "GM26",
    "category": "地理環境",
    "type": "multiple",
    "question": "聯新國際醫院位於平鎮區何路段?",
    "options": [
      "復旦路二段",
      "廣泰路",
      "文化街。"
    ],
    "answer": 1,
    "explanation": "正確答案：廣泰路",
    "mnemonic": "📍 記路段：廣泰路"
  },
  {
    "id": "GM27",
    "category": "地理環境",
    "type": "multiple",
    "question": "陽明醫院位於平鎮區何路段?",
    "options": [
      "育英路",
      "新興路",
      "延平路二段。"
    ],
    "answer": 2,
    "explanation": "正確答案：延平路二段。",
    "mnemonic": "📍 記路段：延平路二段。"
  },
  {
    "id": "GM28",
    "category": "地理環境",
    "type": "multiple",
    "question": "新永和醫院位於平鎮區何路段?",
    "options": [
      "德育路",
      "延平路一段",
      "中原路。"
    ],
    "answer": 1,
    "explanation": "正確答案：延平路一段",
    "mnemonic": "📍 記路段：延平路一段"
  },
  {
    "id": "GM29",
    "category": "地理環境",
    "type": "multiple",
    "question": "新勢公園位於平鎮區何路段?",
    "options": [
      "新興路",
      "光復路",
      "中原路。"
    ],
    "answer": 2,
    "explanation": "正確答案：中原路。",
    "mnemonic": "📍 記路段：中原路。"
  },
  {
    "id": "GM30",
    "category": "地理環境",
    "type": "multiple",
    "question": "雲南文化公園位於平鎮區何路段?",
    "options": [
      "忠貞一街",
      "中山路",
      "龍德路。"
    ],
    "answer": 0,
    "explanation": "正確答案：忠貞一街",
    "mnemonic": "📍 記路段：忠貞一街"
  },
  {
    "id": "GM31",
    "category": "地理環境",
    "type": "multiple",
    "question": "八德興仁花園夜市位於八德區何路段?",
    "options": [
      "仁德路",
      "中山路",
      "長興路。"
    ],
    "answer": 2,
    "explanation": "正確答案：長興路。",
    "mnemonic": "📍 記路段：長興路。"
  },
  {
    "id": "GM32",
    "category": "地理環境",
    "type": "multiple",
    "question": "國軍退除役官兵輔導委員會桃園榮譽國民之家位於八德區何路段?",
    "options": [
      "興豐路",
      "廣興路",
      "建國路。"
    ],
    "answer": 0,
    "explanation": "正確答案：興豐路",
    "mnemonic": "📍 記路段：興豐路"
  },
  {
    "id": "GM33",
    "category": "地理環境",
    "type": "multiple",
    "question": "八德埤塘自然生態公園位於八德區何路段?",
    "options": [
      "大興路",
      "興豐路",
      "介壽路。"
    ],
    "answer": 1,
    "explanation": "正確答案：興豐路",
    "mnemonic": "📍 記路段：興豐路"
  },
  {
    "id": "GM34",
    "category": "地理環境",
    "type": "multiple",
    "question": "置地生活廣場位於八德區何路段?",
    "options": [
      "介壽路一段",
      "義勇街",
      "永福街。"
    ],
    "answer": 0,
    "explanation": "正確答案：介壽路一段",
    "mnemonic": "📍 記路段：介壽路一段"
  },
  {
    "id": "GM35",
    "category": "地理環境",
    "type": "multiple",
    "question": "中祥食品位於八德區何路段?",
    "options": [
      "建國路",
      "廣福路",
      "和強路。"
    ],
    "answer": 1,
    "explanation": "正確答案：廣福路",
    "mnemonic": "📍 記路段：廣福路"
  },
  {
    "id": "GM36",
    "category": "地理環境",
    "type": "multiple",
    "question": "楊梅火車站位於楊梅區何路段?",
    "options": [
      "金德路",
      "光前路",
      "大成路。"
    ],
    "answer": 2,
    "explanation": "正確答案：大成路。",
    "mnemonic": "📍 記路段：大成路。"
  },
  {
    "id": "GM37",
    "category": "地理環境",
    "type": "multiple",
    "question": "埔心火車站位於楊梅區何路段?",
    "options": [
      "中興路",
      "永美路",
      "中正路。"
    ],
    "answer": 1,
    "explanation": "正確答案：永美路",
    "mnemonic": "📍 記路段：永美路"
  },
  {
    "id": "GM38",
    "category": "地理環境",
    "type": "multiple",
    "question": "楊梅天成醫院位於楊梅區何路段?",
    "options": [
      "自立街",
      "環東路",
      "中山北路一段。"
    ],
    "answer": 2,
    "explanation": "正確答案：中山北路一段。",
    "mnemonic": "📍 記路段：中山北路一段。"
  },
  {
    "id": "GM39",
    "category": "地理環境",
    "type": "multiple",
    "question": "富岡火車站位於楊梅區何路段?",
    "options": [
      "成功路",
      "中華街",
      "富源街。"
    ],
    "answer": 0,
    "explanation": "正確答案：成功路",
    "mnemonic": "📍 記路段：成功路"
  },
  {
    "id": "GM40",
    "category": "地理環境",
    "type": "multiple",
    "question": "怡仁綜合醫院位於楊梅區何路段?",
    "options": [
      "中山北路",
      "楊新路",
      "楊新北路"
    ],
    "answer": 2,
    "explanation": "正確答案：楊新北路",
    "mnemonic": "📍 記路段：楊新北路"
  },
  {
    "id": "GM41",
    "category": "地理環境",
    "type": "multiple",
    "question": "桃園美國學校TYAS位於蘆竹區何路段?",
    "options": [
      "開南路",
      "龍林街",
      "新興街。"
    ],
    "answer": 0,
    "explanation": "正確答案：開南路",
    "mnemonic": "📍 記路段：開南路"
  },
  {
    "id": "GM42",
    "category": "地理環境",
    "type": "multiple",
    "question": "尊爵天際大飯店位於蘆竹區何路段?",
    "options": [
      "錦中街",
      "南崁路一段",
      "中正路。"
    ],
    "answer": 1,
    "explanation": "正確答案：南崁路一段",
    "mnemonic": "📍 記路段：南崁路一段"
  },
  {
    "id": "GM43",
    "category": "地理環境",
    "type": "multiple",
    "question": "TAIMALL台茂購物中心位於蘆竹區何路段?",
    "options": [
      "南崁路一段",
      "長榮路",
      "南山路一段。"
    ],
    "answer": 0,
    "explanation": "正確答案：南崁路一段",
    "mnemonic": "📍 記路段：南崁路一段"
  },
  {
    "id": "GM44",
    "category": "地理環境",
    "type": "multiple",
    "question": "中華民國中央警察大學位於龜山區何路段?",
    "options": [
      "大湖路",
      "樹人路",
      "員林坑路。"
    ],
    "answer": 1,
    "explanation": "正確答案：樹人路",
    "mnemonic": "📍 記路段：樹人路"
  },
  {
    "id": "GM45",
    "category": "地理環境",
    "type": "multiple",
    "question": "桃園長庚紀念醫院位於龜山區何路段?",
    "options": [
      "振興路",
      "西勢湖路",
      "頂湖路。"
    ],
    "answer": 2,
    "explanation": "正確答案：頂湖路。",
    "mnemonic": "📍 記路段：頂湖路。"
  },
  {
    "id": "GM46",
    "category": "地理環境",
    "type": "multiple",
    "question": "長庚高爾夫球場位於龜山區何路段?",
    "options": [
      "振興路",
      "長庚球場路",
      "頂湖路。"
    ],
    "answer": 1,
    "explanation": "正確答案：長庚球場路",
    "mnemonic": "📍 記路段：長庚球場路"
  },
  {
    "id": "GM47",
    "category": "地理環境",
    "type": "multiple",
    "question": "龍潭渴望園區位於龍潭區何路段?",
    "options": [
      "渴望一路",
      "渴望二路",
      "渴望路。"
    ],
    "answer": 2,
    "explanation": "正確答案：渴望路。",
    "mnemonic": "📍 記路段：渴望路。"
  },
  {
    "id": "GM48",
    "category": "地理環境",
    "type": "multiple",
    "question": "國軍桃園總醫院位於龍潭區何路段?",
    "options": [
      "中興路",
      "武中路",
      "成功路。"
    ],
    "answer": 0,
    "explanation": "正確答案：中興路",
    "mnemonic": "📍 記路段：中興路"
  },
  {
    "id": "GM49",
    "category": "地理環境",
    "type": "multiple",
    "question": "法務部矯正署桃園女子監獄位於龍潭區何路段?",
    "options": [
      "民族路",
      "中正路佳安段",
      "中正路三林段。"
    ],
    "answer": 2,
    "explanation": "正確答案：中正路三林段。",
    "mnemonic": "📍 記路段：中正路三林段。"
  },
  {
    "id": "GM50",
    "category": "地理環境",
    "type": "multiple",
    "question": "小人國主題樂園位於龍潭區何路段?",
    "options": [
      "高原路",
      "光明路",
      "福源路。"
    ],
    "answer": 0,
    "explanation": "正確答案：高原路",
    "mnemonic": "📍 記路段：高原路"
  },
  {
    "id": "GM51",
    "category": "地理環境",
    "type": "multiple",
    "question": "龍潭敏盛醫院位於龍潭區何路段?",
    "options": [
      "工一路",
      "中豐路",
      "干城路。"
    ],
    "answer": 1,
    "explanation": "正確答案：中豐路",
    "mnemonic": "📍 記路段：中豐路"
  },
  {
    "id": "GM52",
    "category": "地理環境",
    "type": "multiple",
    "question": "大溪老街位於大溪區何路段?",
    "options": [
      "和平路",
      "中正路",
      "中央路。"
    ],
    "answer": 0,
    "explanation": "正確答案：和平路",
    "mnemonic": "📍 記路段：和平路"
  },
  {
    "id": "GM53",
    "category": "地理環境",
    "type": "multiple",
    "question": "國防大學理工學院位於大溪區何路段?",
    "options": [
      "員林路三段",
      "石園路",
      "三元一街。"
    ],
    "answer": 1,
    "explanation": "正確答案：石園路",
    "mnemonic": "📍 記路段：石園路"
  },
  {
    "id": "GM54",
    "category": "地理環境",
    "type": "multiple",
    "question": "慈湖陵寢【前慈湖】位於大溪區何路段?",
    "options": [
      "復興路一段",
      "復興路二段",
      "慈康路。"
    ],
    "answer": 0,
    "explanation": "正確答案：復興路一段",
    "mnemonic": "📍 記路段：復興路一段"
  },
  {
    "id": "GM55",
    "category": "地理環境",
    "type": "multiple",
    "question": "桃園市原住民文化會館位於大溪區何路段??",
    "options": [
      "仁一街",
      "福居街",
      "員林路一段。"
    ],
    "answer": 2,
    "explanation": "正確答案：員林路一段。",
    "mnemonic": "📍 記路段：員林路一段。"
  },
  {
    "id": "GM56",
    "category": "地理環境",
    "type": "multiple",
    "question": "觀音區衛生所位於觀音區何路段?",
    "options": [
      "文化路",
      "觀新路",
      "仁愛路。"
    ],
    "answer": 1,
    "explanation": "正確答案：觀新路",
    "mnemonic": "📍 記路段：觀新路"
  },
  {
    "id": "GM57",
    "category": "地理環境",
    "type": "multiple",
    "question": "桃園國際機場公司航空科學館位於大園區何路段?",
    "options": [
      "航勤南路",
      "航站北路",
      "航站南路。"
    ],
    "answer": 2,
    "explanation": "正確答案：航站南路。",
    "mnemonic": "📍 記路段：航站南路。"
  },
  {
    "id": "GM58",
    "category": "地理環境",
    "type": "multiple",
    "question": "大園敏盛醫院位於大園區何路段?",
    "options": [
      "新園街",
      "華中街",
      "中園街。"
    ],
    "answer": 1,
    "explanation": "正確答案：華中街",
    "mnemonic": "📍 記路段：華中街"
  },
  {
    "id": "GM59",
    "category": "地理環境",
    "type": "multiple",
    "question": "桃園市大園區公所位於何路段?",
    "options": [
      "大觀路",
      "中正東路",
      "中正西路。"
    ],
    "answer": 2,
    "explanation": "正確答案：中正西路。",
    "mnemonic": "📍 記路段：中正西路。"
  },
  {
    "id": "GM60",
    "category": "地理環境",
    "type": "multiple",
    "question": "居善醫院位於大園區何路段?",
    "options": [
      "大觀路",
      "園科路",
      "環區西路。"
    ],
    "answer": 0,
    "explanation": "正確答案：大觀路",
    "mnemonic": "📍 記路段：大觀路"
  },
  {
    "id": "GM61",
    "category": "地理環境",
    "type": "multiple",
    "question": "甘泉寺(石觀音寺)位於觀音區何路段?",
    "options": [
      "甘泉街",
      "仁愛路",
      "中山路。"
    ],
    "answer": 0,
    "explanation": "正確答案：甘泉街",
    "mnemonic": "📍 記路段：甘泉街"
  },
  {
    "id": "GM62",
    "category": "地理環境",
    "type": "multiple",
    "question": "觀音工業區位於觀音區何路段?",
    "options": [
      "大觀路一段",
      "成功路一段",
      "國際路一段。"
    ],
    "answer": 1,
    "explanation": "正確答案：成功路一段",
    "mnemonic": "📍 記路段：成功路一段"
  },
  {
    "id": "GM63",
    "category": "地理環境",
    "type": "multiple",
    "question": "永安漁港位於新屋區何路段?",
    "options": [
      "中山西路一段",
      "中山西路二段",
      "中山西路三段。"
    ],
    "answer": 2,
    "explanation": "正確答案：中山西路三段。",
    "mnemonic": "📍 記路段：中山西路三段。"
  },
  {
    "id": "GM64",
    "category": "地理環境",
    "type": "multiple",
    "question": "衛生福利部桃園醫院【新屋分院】位於新屋區何路段?",
    "options": [
      "中華路",
      "三民路",
      "新褔二路。"
    ],
    "answer": 2,
    "explanation": "正確答案：新褔二路。",
    "mnemonic": "📍 記路段：新褔二路。"
  },
  {
    "id": "GM65",
    "category": "地理環境",
    "type": "multiple",
    "question": "法務部矯正署臺北監獄位於龜山區何路段?",
    "options": [
      "宏德新村",
      "中興路",
      "明興街。"
    ],
    "answer": 0,
    "explanation": "正確答案：宏德新村",
    "mnemonic": "📍 記路段：宏德新村"
  },
  {
    "id": "GM66",
    "category": "地理環境",
    "type": "multiple",
    "question": "東眼山國家森林遊樂區位於桃園市何區?",
    "options": [
      "大溪區",
      "龍潭區",
      "復興區。"
    ],
    "answer": 2,
    "explanation": "正確答案：復興區。",
    "mnemonic": "📍 記路段：復興區。"
  },
  {
    "id": "GM67",
    "category": "地理環境",
    "type": "multiple",
    "question": "中台環境教育資源中心位於觀音區何路段?",
    "options": [
      "環科路",
      "環南路",
      "桃大路。"
    ],
    "answer": 0,
    "explanation": "正確答案：環科路",
    "mnemonic": "📍 記路段：環科路"
  },
  {
    "id": "GM68",
    "category": "地理環境",
    "type": "multiple",
    "question": "小烏來風景特定區位於桃園市何區?",
    "options": [
      "復興區",
      "大溪區",
      "龍潭區。"
    ],
    "answer": 0,
    "explanation": "正確答案：復興區",
    "mnemonic": "📍 記路段：復興區"
  },
  {
    "id": "GM69",
    "category": "地理環境",
    "type": "multiple",
    "question": "桃園火車站位於桃園區何路段?",
    "options": [
      "中正路",
      "大同路",
      "中山路。"
    ],
    "answer": 0,
    "explanation": "正確答案：中正路",
    "mnemonic": "📍 記路段：中正路"
  },
  {
    "id": "GM70",
    "category": "地理環境",
    "type": "multiple",
    "question": "桃園拖吊保管場位於桃園區何路段?",
    "options": [
      "寶慶路",
      "永安北路",
      "大興西路。"
    ],
    "answer": 1,
    "explanation": "正確答案：永安北路",
    "mnemonic": "📍 記路段：永安北路"
  },
  {
    "id": "GM71",
    "category": "地理環境",
    "type": "multiple",
    "question": "法務部矯正署桃園監獄位於桃園區何路段?",
    "options": [
      "國強一街",
      "益壽一街",
      "延壽街。"
    ],
    "answer": 2,
    "explanation": "正確答案：延壽街。",
    "mnemonic": "📍 記路段：延壽街。"
  },
  {
    "id": "GM72",
    "category": "地理環境",
    "type": "multiple",
    "question": "桃園藝文廣場位於桃園區何路段?",
    "options": [
      "慈文路",
      "中正路",
      "大興西路。"
    ],
    "answer": 1,
    "explanation": "正確答案：中正路",
    "mnemonic": "📍 記路段：中正路"
  },
  {
    "id": "GM73",
    "category": "地理環境",
    "type": "multiple",
    "question": "桃園觀光夜市位於桃園區何路段?",
    "options": [
      "民光路",
      "力行路",
      "北埔路。"
    ],
    "answer": 2,
    "explanation": "正確答案：北埔路。",
    "mnemonic": "📍 記路段：北埔路。"
  },
  {
    "id": "GM74",
    "category": "地理環境",
    "type": "multiple",
    "question": "桃園市立體育館【桃園巨蛋】位於桃園區何路段?",
    "options": [
      "三民路一段",
      "成功路一段",
      "春日路。"
    ],
    "answer": 0,
    "explanation": "正確答案：三民路一段",
    "mnemonic": "📍 記路段：三民路一段"
  },
  {
    "id": "GM75",
    "category": "地理環境",
    "type": "multiple",
    "question": "衛生福利部桃園醫院位於桃園區何路段?",
    "options": [
      "龍壽街",
      "華康街",
      "中山路。"
    ],
    "answer": 2,
    "explanation": "正確答案：中山路。",
    "mnemonic": "📍 記路段：中山路。"
  },
  {
    "id": "GM76",
    "category": "地理環境",
    "type": "multiple",
    "question": "聯新國際醫院桃新分院位於桃園區何路段?",
    "options": [
      "復興路",
      "民族路",
      "南華街。"
    ],
    "answer": 0,
    "explanation": "正確答案：復興路",
    "mnemonic": "📍 記路段：復興路"
  },
  {
    "id": "GM77",
    "category": "地理環境",
    "type": "multiple",
    "question": "天主教聖保祿修女會醫院位於桃園區何路段?",
    "options": [
      "保羅街",
      "建新街",
      "金門二街。"
    ],
    "answer": 1,
    "explanation": "正確答案：建新街",
    "mnemonic": "📍 記路段：建新街"
  },
  {
    "id": "GM78",
    "category": "地理環境",
    "type": "multiple",
    "question": "敏盛綜合醫院經國分院位於桃園區何路段?",
    "options": [
      "經國路",
      "春日路",
      "大興路。"
    ],
    "answer": 0,
    "explanation": "正確答案：經國路",
    "mnemonic": "📍 記路段：經國路"
  },
  {
    "id": "GM79",
    "category": "地理環境",
    "type": "multiple",
    "question": "臺北榮民總醫院桃園分院位於桃園區何路段?",
    "options": [
      "成功路一段",
      "成功路二段",
      "成功路三段。"
    ],
    "answer": 2,
    "explanation": "正確答案：成功路三段。",
    "mnemonic": "📍 記路段：成功路三段。"
  },
  {
    "id": "GM80",
    "category": "地理環境",
    "type": "multiple",
    "question": "桃園市議會位於桃園區何路段?",
    "options": [
      "成功路一段",
      "三民路一段",
      "中山東路。"
    ],
    "answer": 1,
    "explanation": "正確答案：三民路一段",
    "mnemonic": "📍 記路段：三民路一段"
  }
];
