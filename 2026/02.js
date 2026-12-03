// Day 2: Fulminating Farmland

function getTotalDistance(program, part) {
	let totalDistance = 0;
	let pattern = "roygbv";
	let programArr =
		part === "part2" ? rearrangeProgram(program) : program.split("");

	let pIndex = 1; // default to 1 as we compare the current c with right

	for (let c of programArr) {
		// move right until we find the match
		while (c !== pattern[pIndex]) {
			pIndex++;
			totalDistance++;

			// reset pIndex back to range (0-5)
			pIndex = pIndex >= 6 ? pIndex % 6 : pIndex;
		}

		// we never compare with the current.
		// always move + 1 before starting to compare
		// this is like setting pIndex to 1 by default
		// but here we just move it right
		pIndex++;
		totalDistance++;
		pIndex = pIndex >= 6 ? pIndex % 6 : pIndex;
	}

	return totalDistance;
}

function rearrangeProgram(program) {
	// hacky solution: since patter is "roygbv"
	// and we start at r always, we can reverse the order of the
	// rest of the pattern and walk through it
	// ideally I'd generate this from the pattern but its ok for now
	let map = new Map([
		["r", 0],
		["v", 0],
		["b", 0],
		["g", 0],
		["y", 0],
		["o", 0],
	]);

	for (let c of program.split("")) {
		if (map.has(c)) {
			map.set(c, map.get(c) + 1);
		}
	}

	return [...map.entries()].map((val) => Array(val[1]).fill(val[0])).flat();
}

// console.log(getTotalDistance("vrvbvg", "part1"));
console.log(getTotalDistance("vrvbvg", "part2"));

console.log(getTotalDistance("groovyyoyo", "part2"));

console.log(getTotalDistance("roygbvroygbvroygbv", "part2"));

// console.log(getTotalDistance("obbvb"));
// console.log(getTotalDistance("roygbv"));
// console.log(getTotalDistance("vbgyor"));
// console.log(getTotalDistance("vvvvvv"));
console.log(
	getTotalDistance(
		"vrroyvrorbryvryvrrbrvrvyvvvbrrorrrrrrybbvbbbrvrvbryoryvobbbyorbvbrborrvvyvyobroyvbyyovyyvybryvorrbvbryyyrryrvvbyyvvyyyrrrvrbboryyrrovryvoyroovvvvbovrrvbbrrvyvbvvyrobrvvvrybbryvrrvrvrrvrbbyrrvvvrorybyrryrrbrrbvvyybrybbryyvvvyrrboryyyrvorovybbbyvyrbyvbbrbbbbobryyrvrvvobvvvoryybvybrbrvbyryovvvbvvoobbrbyrryrbrrrvybvrrrorbryrbvbvbbbyvyvyrbbbbryboboobrrbovyvvborvrvyyvryrvrrrbvryybvbvyrboyyvrovyobyobroryboboyvyroybrybbbryybrrrvvyyooyorrrbvvrroyryrvbbbrbbbyybrbybybybborvbrbbybrrrbboyyybbrvryyvovoyroobyrbbobrovovrvyrybobryvvbrbvyrbbbrvryvovrrvrybbvbvvvrrbbrvbrvvrbybryyyoovryobybvybbbrybvvorrrrbyyyvbvorrbrrrryrvobyrrbbybbrvbvvyyoovybyyyryyovrrrrbvbyorbbbbvrryvyoboybbbvvorbbbbvoybbrroryorrvvryyyybyoyyybyoyorvvyorrrrbryvybyrbvvrrrbrrrrryvybvbbvrbybborroyborbvrboyryyrovbbbbvbrvoyvvrybrrrrbvrvvbvyyvbvbvyyrbvvrvrrbrybvrrybbbovvobrrrvvryvbrbrorryrrobrybbrrvrryrybyyorbvovbooryvrbybrroyvovobvbyvbryryvvrvrrrrborbbborbyrbryorbrorbrybrbbrvyryyvroyvbvyrvbroyrrvrvyyyrovoobbrrorvbyrrryryboyyoovrbobbobvr",
		"part2",
	),
);

// console.log(getTotalDistance("vr")); // first submission was wrong cuz I did not handle case where we'd go form v -> r
// previous implementation had the patterns repeating in the string to cover this but I had removed it so have to reset pIndex when we increase it everytime
