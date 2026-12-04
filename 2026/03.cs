using System;
using System.IO;

static int Main(string filePath)
{
	using var reader = new StreamReader(filePath);
	string line;

	var map = new List<char[]>();

	while ((line = reader.ReadLine()) != null)
	{
		if (string.IsNullOrWhiteSpace(line)) continue;
		map.Add(line.ToCharArray());
	}

	int totalSquares = 0;
	for (int x = 0; x < map.Count; x++)
	{
		for (int y = 0; y < map[x].Length; y++)
		{
			var tile = map[x][y];
			if (tile == '#' && x != map.Count - 1 && y != map[x].Length - 1)
			{
				totalSquares += countSquares(x, y, map);
			}
		}
	}

	System.Console.WriteLine($"totalSquares: {totalSquares}", totalSquares);
	return totalSquares;
}

static int countSquares(int x, int y, List<char[]> map)
{
	int squares = 0;
	// so now we go through the row and find tree
	// if we find a tree, we get the distance 
	// and only test if the square exists using
	// distance from x & y
	for (int i = x + 1; i < map.Count; i++)
	{
		if (map[i][y] == '#')
		{
			int distance = i - x;
			if (y + distance < map[x].Length &&
					map[x][y + distance] == '#' &&
					map[x + distance][y] == '#' &&
			 		map[x + distance][y + distance] == '#')
			{
				squares += 1;
			}
		}
	}

	return squares;
}

Main("03-input.txt");

