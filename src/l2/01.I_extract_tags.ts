// extract key words from HTML tags from <>

const str = "<h1> this is a heading </h1>";
const tagRegexp = /\<([^>]+)\>/g;
const textRegexp = />([^<]+)</g;

const tags = [
	...str.matchAll(tagRegexp).map((mh) => {
		return mh[1];
	}),
];

const text = [
	...str.matchAll(textRegexp).map((mh) => {
		return mh[1];
	}),
];

console.log(tags, text);
