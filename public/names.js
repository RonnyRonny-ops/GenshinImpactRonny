/* Genshin character names (display name -> aliases) used to turn long video titles into a clean answer */
window.GENSHIN_NAMES = (() => {
  const base = ["Aino","Albedo","Alhaitham","Aloy","Alyosha","Amber","Arataki Itto","Arlecchino","Baizhu","Barbara","Beidou","Bennett","Candace","Charlotte","Chasca","Chevreuse","Chiori","Chongyun","Citlali","Clorinde","Collei","Columbina","Cyno","Dahlia","Dehya","Diluc","Diona","Dori","Durin","Emilie","Escoffier","Eula","Faruzan","Fischl","Flins","Freminet","Furina","Gaming","Ganyu","Gorou","Hu Tao","Iansan","Ifa","Illuga","Ineffa","Jahoda","Jean","Kachina","Kaedehara Kazuha","Kaeya","Kamisato Ayaka","Kamisato Ayato","Kaveh","Keqing","Kinich","Kirara","Klee","Kujou Sara","Kuki Shinobu","Lan Yan","Lauma","Layla","Linnea","Lisa","Lohen","Lynette","Lyney","Mavuika","Mika","Mitya","Mona","Mualani","Nahida","Navia","Nefer","Neuvillette","Nicole","Nilou","Ningguang","Noelle","Odette","Ororon","Prune","Qiqi","Raiden Shogun","Razor","Rosaria","Sandrone","Sangonomiya Kokomi","Sayu","Sethos","Shenhe","Shikanoin Heizou","Sigewinne","Skirk","Sucrose","Tartaglia","Thoma","Tighnari","Valeriy","Varesa","Varka","Venti","Vesna","Vodyanitsa","Wanderer","Wriothesley","Xiangling","Xianyun","Xiao","Xilonen","Xingqiu","Xinyan","Yae Miko","Yanfei","Yaoyao","Yelan","Yoimiya","Yumemizuki Mizuki","Yun Jin","Zhongli","Zibai","Danica"];
  const extra = {
    "Nhà Lữ Hành": ["traveler", "traveller", "aether", "lumine", "nhà lữ hành"],
    "Raiden Shogun": ["raiden", "shogun", "ei", "baal", "beelzebul"],
    "Kamisato Ayaka": ["ayaka"], "Kamisato Ayato": ["ayato"], "Kaedehara Kazuha": ["kazuha"],
    "Sangonomiya Kokomi": ["kokomi"], "Arataki Itto": ["itto"], "Kuki Shinobu": ["shinobu"],
    "Shikanoin Heizou": ["heizou"], "Yumemizuki Mizuki": ["mizuki"], "Kujou Sara": ["kujou sara", "sara"],
    "Tartaglia": ["childe", "ajax"], "Wanderer": ["scaramouche", "kunikuzushi", "kẻ lang thang"],
    "Yae Miko": ["yae"], "Hu Tao": ["hutao"], "Venti": ["barbatos"], "Zhongli": ["morax", "rex lapis"],
    "Nahida": ["kusanali", "lesser lord kusanali", "buer"], "Furina": ["focalors"], "Xiao": ["alatus"],
    "Yun Jin": ["yunjin"], "Lan Yan": ["lanyan"], "Arlecchino": ["the knave", "peruere"],
    "Băng Thần": ["tsaritsa", "anastasya", "cryo archon", "băng thần"],
    "Il Dottore": ["dottore", "zandik"], "La Signora": ["signora", "rosalyne"], "Il Capitano": ["capitano"],
    "Pierro": ["pierro", "the jester"], "Pulcinella": ["pulcinella"], "Pantalone": ["pantalone"],
    "Dainsleif": ["dainsleif", "dain"], "Paimon": ["paimon"],
  };
  const list = [];
  for (const n of base) list.push([n, [n.toLowerCase()]]);
  for (const [n, al] of Object.entries(extra)) {
    const hit = list.find((x) => x[0] === n);
    if (hit) hit[1].push(...al); else list.push([n, al]);
  }
  return list;
})();
