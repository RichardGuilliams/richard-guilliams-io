const Append = {};

Append.end = (str: string) => {
	return ' ' + str;
}

Append.start = (str: string) => {
	return str + ' ';
}

Append.safe = (str: string) => {
	return ' ' + str + ' '
}

export default Append;
