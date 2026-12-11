// translate map zoom level
const mapZoomLevel = zoom => {
	/*
	Map Nominatim detail levels vs. Plugin Detail levels
	|                 NOMINATIM                     |  ACF OpenStreetMap Field |
	|-----------------------------------------------|--------------------------|
	|  zoom | Detail level (DE) | Detail level (US) |    zoom | Detail level   |
	|-------|-------------------|-------------------|---------|----------------|
	|     0 | country           | country           |       0 | country        |
	|     1 | country           | country           |       1 | country        |
	|     2 | country           | country           |       2 | country        |
	|     3 | country           | country           |       3 | country        |
	|     4 | country           | country           |       5 | state          |
	|     5 | state             | state             |       8 | county         |
	|     6 | state             | state             |      10 | village        |
	|     7 | state             | state             |      10 | village        |
	|     8 | county            | city              |      10 | village        |
	|     9 | county            | city              |      10 | village        |
	|    10 | village           | city              |      10 | village/suburb |
	|    11 | village           | city              |      16 | road (major)   |
	|    12 | village           | city              |      16 | road (major)   |
	|    13 | village           | suburb            |      16 | road (major)   |
	|    14 | postcode          | neighbourhood     |      16 | road (major)   |
	|    15 | postcode          | neighbourhood     |      17 | road (+minor)  |
	|    16 | road (major)      | road (major)      |      18 | building       |
	|    17 | road (+minor)     | road (+minor)     |      18 | building       |
	|    18 | building          | building          |      18 | building       |
	*/
	const mapping = {
		4: 5, // country => state
		5: 8, // state => county
		6: 10, // state => village
		7: 10, // state => village
		8: 10, // state => village
		9: 10, // state => village
		11: 16, // village => major road
		12: 16, // village => major road
		13: 16, // village => major road
		14: 16, // postcode/neighbourhood => major road
		15: 17, // postcode/neighbourhood => major road
		16: 18, // major road => building
		17: 18, // minor road => building
	}
	return mapping[zoom] ?? zoom
}

export { mapZoomLevel }
