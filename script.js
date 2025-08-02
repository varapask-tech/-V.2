
function transformText() {
  const lines = document.getElementById("inputText").value.trim().split("\n");
  const filteredLines = lines.filter(l => !l.includes("📌 แอดมินขอสรุปยอดนะคะ"));
  const product = document.getElementById("productLine").value;
  const page = document.getElementById("pageLine").value;
  const today = new Date().toISOString().split("T")[0];
  let output = [];

  const code = filteredLines[0]?.trim();
  const name = filteredLines[1]?.trim();
  output.push(`=${code}.${name}`);
  output.push(`=${product}`);

  const cod = filteredLines.find(l => l.toLowerCase().includes("cod"))?.split(":")[1]?.trim() || "";
  output.push(`=COD/${cod}`);

  const fb = filteredLines.find(l => l.toLowerCase().includes("fb:"))?.split(":")[1]?.trim() || "";
  const pg = filteredLines.find(l => l.toLowerCase().includes("pg:"))?.split(":")[1]?.trim() || "";
  const admin = filteredLines.find(l => l.toLowerCase().includes("admin:"))?.split(":")[1]?.trim() || "";
  const phone = filteredLines.find(l => /^0[689]\d{8}$/.test(l)) || "";

  let zip = "";
  const zipCandidates = filteredLines.filter(l => /\b\d{5}\b/.test(l));
  if (zipCandidates.length > 0) {
    zip = zipCandidates[0].match(/\b\d{5}\b/)[0];
  }

  let province = "";
  const zipLine = zipCandidates[0] || "";
  if (zipLine.includes("กรุงเทพ") || filteredLines.some(l => l.includes("เขต") || l.includes("แขวง"))) {
    province = "กรุงเทพมหานคร";
  } else {
    const matchProv = zipLine.match(/จ\.\s*(\S+)/);
    if (matchProv) province = matchProv[1];
  }

  let khwaeng = filteredLines.find(l => l.includes("แขวง")) || "";
  let khet = filteredLines.find(l => l.includes("เขต")) || "";
  let tambon = filteredLines.find(l => l.includes("ต.")) || "";
  let amphur = filteredLines.find(l => l.includes("อ.")) || "";

  if (province === "กรุงเทพมหานคร") {
    if (!khwaeng.includes("แขวง")) khwaeng = "แขวง" + khwaeng;
    if (!khet.includes("เขต")) khet = "เขต" + khet;
  } else {
    if (!tambon.includes("ต.")) tambon = "ต." + tambon;
    if (!amphur.includes("อ.")) amphur = "อ." + amphur;
  }

  const addressLines = filteredLines.filter(
    l => !l.startsWith(code) &&
         !l.startsWith(name) &&
         !l.includes("COD") &&
         !l.includes("Fb") &&
         !l.includes("Pg") &&
         !l.includes("Admin") &&
         !/^0[689]/.test(l) &&
         !/\d{5}/.test(l) &&
         !l.includes("จังหวัด")
  );

  let fullAddress = addressLines.join(" ");
  if (province === "กรุงเทพมหานคร") {
    fullAddress += ` ${khwaeng} ,${khet}`;
  } else {
    fullAddress += ` ${tambon} ,${amphur}`;
  }

  output.push("=" + fullAddress.trim());
  output.push("=" + province);
  output.push("=" + zip);
  output.push("=" + phone);
  output.push("=" + fb);
  output.push("=" + admin);
  output.push("=" + page);
  output.push("=" + today);

  document.getElementById("outputText").textContent = output.join("\n");
}

function resetForm() {
  document.getElementById("inputText").value = "";
  document.getElementById("outputText").textContent = "📋 ผลลัพธ์จะแสดงตรงนี้...";
}

function copyOutput() {
  const text = document.getElementById("outputText").textContent;
  navigator.clipboard.writeText(text).then(() => alert("✅ คัดลอกผลลัพธ์แล้ว!"));
}
