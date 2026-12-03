// Day 2: Fulminating Farmland

function getTotalDistance(program) {
	let totalDistance = 0;
	let pattern = "roygbv";
	let pIndex = 1; // default to 1 as we compare the current c with right

	for (let c of program.split("")) {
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

// console.log(getTotalDistance("obbvb"));
// console.log(getTotalDistance("roygbv"));
// console.log(getTotalDistance("vbgyor"));
// console.log(getTotalDistance("vvvvvv"));
console.log(
	getTotalDistance(
		"vrroyvrorbryvryvrrbrvrvyvvvbrrorrrrrrybbvbbbrvrvbryoryvobbbyorbvbrborrvvyvyobroyvbyyovyyvybryvorrbvbryyyrryrvvbyyvvyyyrrrvrbboryyrrovryvoyroovvvvbovrrvbbrrvyvbvvyrobrvvvrybbryvrrvrvrrvrbbyrrvvvrorybyrryrrbrrbvvyybrybbryyvvvyrrboryyyrvorovybbbyvyrbyvbbrbbbbobryyrvrvvobvvvoryybvybrbrvbyryovvvbvvoobbrbyrryrbrrrvybvrrrorbryrbvbvbbbyvyvyrbbbbryboboobrrbovyvvborvrvyyvryrvrrrbvryybvbvyrboyyvrovyobyobroryboboyvyroybrybbbryybrrrvvyyooyorrrbvvrroyryrvbbbrbbbyybrbybybybborvbrbbybrrrbboyyybbrvryyvovoyroobyrbbobrovovrvyrybobryvvbrbvyrbbbrvryvovrrvrybbvbvvvrrbbrvbrvvrbybryyyoovryobybvybbbrybvvorrrrbyyyvbvorrbrrrryrvobyrrbbybbrvbvvyyoovybyyyryyovrrrrbvbyorbbbbvrryvyoboybbbvvorbbbbvoybbrroryorrvvryyyybyoyyybyoyorvvyorrrrbryvybyrbvvrrrbrrrrryvybvbbvrbybborroyborbvrboyryyrovbbbbvbrvoyvvrybrrrrbvrvvbvyyvbvbvyyrbvvrvrrbrybvrrybbbovvobrrrvvryvbrbrorryrrobrybbrrvrryrybyyorbvovbooryvrbybrroyvovobvbyvbryryvvrvrrrrborbbborbyrbryorbrorbrybrbbrvyryyvroyvbvyrvbroyrrvrvyyyrovoobbrrorvbyrrryryboyyoovrbobbobvr",
	),
);

console.log(getTotalDistance("vr")); // first submission was wrong cuz I did not handle case where we'd go form v -> r
// previous implementation had the patterns repeating in the string to cover this but I had removed it so have to reset pIndex when we increase it everytime
