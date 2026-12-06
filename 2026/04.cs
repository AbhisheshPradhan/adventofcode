using System;
using System.IO;

static int CountInstructions()
{
  string[] lines = File.ReadAllLines("04-input.txt");
  int count = 0;

  foreach (string line in lines)
  {
    if (string.IsNullOrWhiteSpace(line)) continue;

    var possibleLetters = new List<char>();
    foreach (char c in line)
    {
      if (line.Contains('?') &&
          c != '?' &&
          !possibleLetters.Contains(c)
        )
      {
        possibleLetters.Add(c);
      }
    }

    // all ?, one letter only done
    // now we need to make a pattern using possible letters
    if (possibleLetters.Count > 1)
    {

    }
    else
    {
      count++;
    }
    System.Console.WriteLine($"barcode: {line}, letters: { [.. possibleLetters]}, count: {count}");


    // possible options are only letters that area already in the bar code
    // e.g. for rgbrgbrgbr, possible is just rgb.
    // so we try every permutation of rgb that satisfies the condition
    // that the bar code is a substring of this pattern
    // so we can repeat and create the string > bar code.length
    // then test of substring
    // count is the number of letters used (pattern.length)
  }

  return count;
}

CountInstructions();

// charge = per instruction
// [r, o, y, g, b, v]

// no ? means just find the shorted sequence possible
// illegal colour => pick any colour but be efficient
// i.e. maybe we can repeat pattern

// rgbrgbrgbr => rgbrgbrgb => 3  rgb
// ?rv        => vrv        => 2  vr
// o??v???y   => ovyvoovy   => 5  ovyvo
// ??bg?v??   => bvbgbvbg   => 4  bvbg 4
// ??b?????   => bbbbbbbb   => 1  b only
// ???        => rrr        => 1  r only

// so the final ? we dont need to count
//

