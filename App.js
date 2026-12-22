import React, { useEffect, useMemo, useState } from "react";
import { SafeAreaView, View, Text, TextInput, ScrollView, Pressable, StyleSheet, StatusBar } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import entries from "./src/data/content.json";

const CATEGORIES = ["Alle Themen", ...Array.from(new Set(entries.map(x => x.category)))];
const TYPES = ["Alle Inhalte", "Wissen", "Übungsidee", "Spielidee", "Elternberatung", "Therapeutischer Tipp"];

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Alle Themen");
  const [type, setType] = useState("Alle Inhalte");
  const [selected, setSelected] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);

  useEffect(() => { AsyncStorage.getItem("kpp-favorites").then(v => { if (v) setFavorites(JSON.parse(v)); }).catch(()=>{}); }, []);
  const toggleFavorite = async id => {
    const next = favorites.includes(id) ? favorites.filter(x => x !== id) : [...favorites, id];
    setFavorites(next);
    try { await AsyncStorage.setItem("kpp-favorites", JSON.stringify(next)); } catch(e) {}
  };

  const filtered = useMemo(() => entries.filter(item => {
    const haystack = [item.title,item.summary,item.category,item.type,item.content,...item.goals,...item.ideas].join(" ").toLowerCase();
    return (category === "Alle Themen" || item.category === category)
      && (type === "Alle Inhalte" || item.type === type)
      && (!showFavorites || favorites.includes(item.id))
      && haystack.includes(query.toLowerCase());
  }), [query, category, type, favorites, showFavorites]);

  const Chip = ({label, active, onPress}) => <Pressable onPress={onPress} style={[styles.chip, active && styles.chipActive]}><Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text></Pressable>;
  const Section = ({title, items}) => items?.length ? <View style={styles.section}><Text style={styles.sectionTitle}>{title}</Text>{items.map((x,i)=><Text key={i} style={styles.bullet}>• {x}</Text>)}</View> : null;

  if (selected) return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content"/>
      <View style={styles.detailHeader}>
        <Pressable onPress={()=>setSelected(null)}><Text style={styles.back}>‹ Zurück zur Sammlung</Text></Pressable>
        <Pressable onPress={()=>toggleFavorite(selected.id)}><Text style={styles.favorite}>{favorites.includes(selected.id) ? "★ Gespeichert" : "☆ Merken"}</Text></Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.detail}>
        <Text style={styles.eyebrow}>{selected.category} · {selected.type} · {selected.age}</Text>
        <Text style={styles.detailTitle}>{selected.title}</Text>
        <Text style={styles.summary}>{selected.summary}</Text>
        <View style={styles.section}><Text style={styles.sectionTitle}>Hintergrundwissen</Text><Text style={styles.body}>{selected.content}</Text></View>
        <Section title="Therapeutische Ziele" items={selected.goals}/>
        <Section title="Material und Vorbereitung" items={selected.materials}/>
        <Section title="Durchführung Schritt für Schritt" items={selected.steps}/>
        <Section title="Erleichterungen" items={selected.easier}/>
        <Section title="Steigerungen" items={selected.harder}/>
        <Section title="Worauf achten?" items={selected.observe}/>
        <Section title="Alters- und Entwicklungsvarianten" items={Object.entries(selected.ageVariants || {}).map(([k,v]) => `${k}: ${v}`)}/>
        <Section title="Ideen für die Praxis" items={selected.ideas}/>
        <Section title="Anregungen für zu Hause" items={selected.homeSuggestions}/>
        <Section title="Sicherheit und Grenzen" items={selected.safety}/>
        <Section title="Quellen und Evidenzhinweise" items={selected.sources}/>
        <View style={styles.section}><Text style={styles.sectionTitle}>Redaktioneller Status</Text><Text style={styles.body}>{selected.reviewStatus}</Text><Text style={styles.bullet}>{selected.evidenceNote}</Text></View>
        <Text style={styles.disclaimer}>Fachliche Arbeitshilfe. Vor klinischer Anwendung und Veröffentlichung durch qualifiziertes Fachpersonal prüfen. Individuelle Situation und aktuelle Leitlinien beachten.</Text>
      </ScrollView>
    </SafeAreaView>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content"/>
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.brandRow}>
          <View><Text style={styles.brand}>KINDERPHYSIO PRO</Text><Text style={styles.tagline}>Wissen · Ideen · Inspiration</Text></View>
          <View style={styles.offline}><Text style={styles.offlineText}>● OFFLINE</Text></View>
        </View>
        <Text style={styles.heading}>Wissensbibliothek</Text>
        <Text style={styles.intro}>Fachwissen und Anregungen für den pädiatrisch-physiotherapeutischen Alltag.</Text>
        <TextInput value={query} onChangeText={setQuery} placeholder="Thema, Begriff oder Idee suchen …" placeholderTextColor="#7B8794" style={styles.search}/>
        <View style={styles.rowBetween}><Text style={styles.label}>Themen</Text><Pressable onPress={()=>setShowFavorites(!showFavorites)}><Text style={styles.favorite}>{showFavorites ? "Alle Inhalte anzeigen" : "☆ Favoriten"}</Text></Pressable></View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {CATEGORIES.map(c=><Chip key={c} label={c} active={category===c} onPress={()=>setCategory(c)}/>)}
        </ScrollView>
        <Text style={styles.label}>Inhaltstyp</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {TYPES.map(t=><Chip key={t} label={t} active={type===t} onPress={()=>setType(t)}/>)}
        </ScrollView>
        <View style={styles.rowBetween}><Text style={styles.label}>{showFavorites ? "Deine Favoriten" : "Einträge"}</Text><Text style={styles.count}>{filtered.length} Inhalte</Text></View>
        {filtered.map(item=><Pressable key={item.id} onPress={()=>setSelected(item)} style={styles.card}>
          <View style={styles.cardTop}><Text style={styles.cardCategory}>{item.category} · {item.type}</Text><Text style={styles.star}>{favorites.includes(item.id) ? "★" : ""}</Text></View>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.cardSummary}>{item.summary}</Text>
          <Text style={styles.cardMeta}>{item.age}  ·  Weiterlesen ›</Text>
        </Pressable>)}
        {!filtered.length && <Text style={styles.empty}>Keine passenden Inhalte gefunden. Passe Suche oder Filter an.</Text>}
        <Text style={styles.footer}>Alle freigegebenen Inhalte werden lokal mit der App ausgeliefert. Diese erste Version enthält Beispielinhalte und ist noch nicht für die klinische Nutzung freigegeben.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
 safe:{flex:1,backgroundColor:"#F4F7FA"}, page:{padding:20,paddingBottom:40}, brandRow:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginBottom:26},
 brand:{fontSize:12,fontWeight:"800",letterSpacing:2,color:"#24577A"},tagline:{fontSize:12,color:"#6B7C8F",marginTop:4},
 offline:{backgroundColor:"#E2F3EA",paddingHorizontal:10,paddingVertical:6,borderRadius:20},offlineText:{fontSize:10,fontWeight:"800",color:"#26734D"},
 heading:{fontSize:28,fontWeight:"800",color:"#17324D"},intro:{fontSize:14,color:"#5E6E7E",lineHeight:20,marginTop:6,marginBottom:18},
 search:{backgroundColor:"#FFFFFF",borderRadius:13,padding:14,fontSize:15,borderWidth:1,borderColor:"#E0E7EE",marginBottom:20},
 rowBetween:{flexDirection:"row",justifyContent:"space-between",alignItems:"center"},label:{fontSize:13,fontWeight:"800",color:"#34495E",marginBottom:9,marginTop:4},favorite:{fontSize:12,color:"#24658C",fontWeight:"700"},
 chips:{gap:8,paddingBottom:14},chip:{paddingHorizontal:13,paddingVertical:9,borderRadius:20,backgroundColor:"#E7EDF3"},chipActive:{backgroundColor:"#24577A"},chipText:{fontSize:12,color:"#435466"},chipTextActive:{color:"#FFFFFF",fontWeight:"700"},
 count:{fontSize:11,color:"#7B8794",marginBottom:8},card:{backgroundColor:"#FFFFFF",borderRadius:16,padding:16,marginBottom:11,borderWidth:1,borderColor:"#E6ECF1"},
 cardTop:{flexDirection:"row",justifyContent:"space-between"},cardCategory:{fontSize:10,color:"#34749C",fontWeight:"800",textTransform:"uppercase",letterSpacing:.5},star:{color:"#D69B22"},
 cardTitle:{fontSize:17,fontWeight:"800",color:"#20384D",marginTop:9},cardSummary:{fontSize:13,color:"#617182",lineHeight:19,marginTop:5},cardMeta:{fontSize:11,color:"#34749C",fontWeight:"700",marginTop:12},
 empty:{textAlign:"center",color:"#687887",padding:24},footer:{fontSize:10,color:"#8995A1",lineHeight:15,marginTop:20},
 detailHeader:{paddingHorizontal:20,paddingVertical:14,flexDirection:"row",justifyContent:"space-between",backgroundColor:"#FFFFFF"},back:{color:"#24658C",fontWeight:"700"},detail:{padding:20,paddingBottom:40},
 eyebrow:{fontSize:11,color:"#34749C",fontWeight:"800",textTransform:"uppercase",letterSpacing:.5},detailTitle:{fontSize:27,fontWeight:"800",color:"#17324D",marginTop:8},summary:{fontSize:15,color:"#5E6E7E",lineHeight:22,marginTop:8,marginBottom:12},
 section:{backgroundColor:"#FFFFFF",padding:16,borderRadius:14,marginTop:12,borderWidth:1,borderColor:"#E6ECF1"},sectionTitle:{fontSize:14,fontWeight:"800",color:"#24577A",marginBottom:9},body:{fontSize:14,lineHeight:22,color:"#34495E"},bullet:{fontSize:13,lineHeight:20,color:"#34495E",marginBottom:5},
 disclaimer:{fontSize:11,color:"#7A8792",lineHeight:16,marginTop:18}
});
