const end = (str: string) => {
	return ' ' + str;
}

const start = (str: string) => {
	return str + ' ';
}

const safe = (str: string) => {
	return ' ' + str + ' '
}

const Append = {
	end,
	start,
	safe
};

export default Append;
