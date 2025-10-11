const sw = {
    descriptor: {
        Mod: "Star Wars",
        Author: "DKopal",
        Description: "4 new star wars nations."
    },
    cultures: {
        human: {
            names: ["John", "William", "Mary", "Elizabeth", "Robert", "Catherine"],
            dynasties: ["Smith", "Johnson", "Williams", "Brown", "Miller", "Taylor"],
            base_production: 2,
            base_taxes: 2,
            base_mil: 2,
            commoners: ["Carter", "Cooper", "Mason", "Baker", "Shepherd", "Fletcher"]
        },
        jutt: {
            names: ["Amar", "Balraj", "Gurpreet", "Harjit", "Kuldeep", "Manjit", "Satinder", "Ravinder"],
            dynasties: ["Sandhu", "Gill", "Dhillon", "Sidhu", "Maan", "Brar", "Cheema", "Randhawa"],
            base_production: 3,
            base_taxes: 1,
            base_mil: 3,
            commoners: ["Chaudhary", "Sekhon", "Deol", "Bajwa", "Virk", "Sarai"]
        },
        mandalorian: {
            names: ["Jango", "Din", "Bo-Katan", "Sabine", "Pre", "Tor", "Fenn", "Mirta"],
            dynasties: ["Vizsla", "Kryze", "Wren", "Saxon", "Fett", "Ordo", "Rook", "Vau"],
            base_production: 1,
            base_taxes: 1,
            base_mil: 5,
            commoners: ["Veshok", "Kar'tayl", "Solus", "Verd", "Aliit", "Hadala"]
        },
        mixed: {
            names: ["Talon", "Rika", "Orin", "Sora", "Nira", "Kael", "Jora", "Daren"],
            dynasties: ["Korr", "Venn", "Taris", "Solari", "Draven", "Krynn"],
            base_production: 2,
            base_taxes: 2,
            base_mil: 2,
            commoners: ["Vale", "Ordo", "Kesh", "Loran", "Voss", "Daro"],
        },

    },
    nations: {
        REP: {
            color: [0, 51, 204],
            base_production: 3,
            base_taxes: 3,
            base_mil: 2,
            land: 10,
            aggression: 0.2,
            government: "high_republic",
            culture: "human",
        },
        CIS: {
            color: [128, 0, 128],
            base_production: 2,
            base_taxes: 2,
            base_mil: 4,
            land: 6,
            aggression: 0.6,
            government: "confederacy",
            culture: "mixed",
        },
        HUT: {
            color: [34, 139, 34],
            base_production: 2,
            base_taxes: 1,
            base_mil: 3,
            land: 4,
            aggression: 0.5,
            government: "cartel",
            culture: "jutt",
        },
        MAN: {
            color: [192, 192, 192],
            base_production: 1,
            base_taxes: 1,
            base_mil: 5,
            land: 3,
            aggression: 0.7,
            government: "clan_council",
            culture: "mandalorian",
        },
    },
    governments: {
        confederacy: {
            base_production: 2,
            base_taxes: 2,
            base_mil: 3,
            term: -1,
            prefix: "Confederacy of",
            title: "Head of State",
            senate_params: {
                rows: 3,
                name: "Council of Systems"
            }
        },
        cartel: {
            base_production: 3,
            base_taxes: 2,
            base_mil: 2,
            term: -1,
            prefix: "Cartel of",
            title: "Kajidic",
            senate_params: {
                rows: 2,
                name: "Council of Kajidics"
            }
        },
        clan_council: {
            base_production: 2,
            base_taxes: 1,
            base_mil: 4,
            term: -1,
            prefix: "Clan Council of",
            title: "Mand'alor",
            senate_params: {
                rows: 4,
                name: "Council of Clans"
            }
        },
    },
    history: [
        new Event(25019, () => {
            if (RunningGame.ntags.includes("CIS")) {
                RunningGame.Game.nations.CIS.leader = ["Count Dooku", "Count Dooku", "", 50, ["military_leader", "administrative_leader"]]
            }
        }),
        new Event(25019, () => {
            if (RunningGame.ntags.includes("REP")) {
                RunningGame.Game.nations.REP.leader = ["Sheev Palpatine", "Sheev", "Palpatine", 50, ["military_leader", "administrative_leader"]]
            }
        })
    ],
    localisation: {
        REP: "Galactic Republic",
        CIS: "Separatist Alliance",
        HUT: "Hutt Cartel",
        MAN: "Mandalorian Clans",
        human: "Human",
        mandalorian: "Mandalorian",
        hutt: "Hutt",
        mixed: "Mixed"
    },
    powers: [
        {
            text: "Attack",
            color: "#5a0101",
            func: (t1, t2, obj) => {
                if (obj.ntags.includes(t1) && obj.ntags.includes(t2)) {
                    obj.Attack(t1, t2)
                }
            }
        },
        {
            text: "Transfer",
            color: "#015a26",
            func: (t1, t2, obj) => {
                if (obj.ntags.includes(t1) && obj.ntags.includes(t2)) {
                    const n1 = obj.Game.nations[t1]
                    const n2 = obj.Game.nations[t2]
                    n1.land--
                    n2.land++
                    if (n1.land == 0) {
                        delete obj.Game.nations[t1]
                        obj.ntags = obj.ntags.filter(t => t !== t1)
                    }
                }
            }
        },
    ]
}

RunningGame.Game.ntags = []
RunningGame.Game.nations = {}
RunningGame.Game.Year = 25018
RunningGame.LoadMod(sw)