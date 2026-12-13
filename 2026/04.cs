using System;
using System.IO;

static int CountInstructions()
{
    string[] lines = File.ReadAllLines("04-input.txt");
    int count = 0;

    foreach (string line in lines)
    {
        if (string.IsNullOrWhiteSpace(line))
        {
            continue;
        }

        bool found = false;
        int initialLength = 1;
        while (!found && initialLength < line.Length)
        {
            char[][] charGrp = [.. line.Chunk(initialLength)];
            var set = new List<HashSet<char>>(initialLength);
            for (int i = 0; i < initialLength; i++)
            {
                set.Add(new HashSet<char>());
            }
            for (int i = 0; i < charGrp.Length; i++)
            {
                for (int j = 0; j < charGrp[i].Length; j++)
                {
                    if (charGrp[i][j] != '?')
                    {
                        set[j].Add(charGrp[i][j]);
                    }
                }
            }
            if (set.All(s => s.Count <= 1))
            {
                found = true;
            }
            else
            {
                initialLength++;
            }
        }
        count += initialLength;
        System.Console.WriteLine($"barcode: {line}, count: {count}");
    }

    return count;
}

CountInstructions();
