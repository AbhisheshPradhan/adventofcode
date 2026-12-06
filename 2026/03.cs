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
    // same row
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

    // part 2 - add rotation
    for (int j = y + 1; j < map[i].Length; j++)
    {
      if (map[i][j] == '#')
      {
        // so we go the top right
        // now lets find the bottom left and right pairs
        int xDiff = i - x;
        int yDiff = j - y;
        int x3 = x + yDiff;
        int y3 = y - xDiff;
        int x4 = i + yDiff;
        int y4 = j - xDiff;
        if (x3 >= 0 && x3 < map.Count &&
            y3 >= 0 && y3 < map[x].Length &&
            x4 >= 0 && x4 < map.Count &&
            y4 >= 0 && y4 < map[x].Length
        )
        {
          if (
            map[x3][y3] == '#' &&
            map[x4][y4] == '#'
          )
          {
            squares += 1;
          }
        }
      }
    }
  }

  return squares;
}

Main("03-input.txt");

