const EmailTemplate = {};

EmailTemplate.Contact = ({name, subject, email, message}) => {
	return(
		<div>
			<h1>New Inquiry From: {name}</h1>
			<h2>Inquiring About: {subject}</h2>
			<h2>Message: </h2>
			<p>{message}</p>
			<h2>Reply To: {email}</h2>
		</div>
	)
}

export defaul EmailTemplate;
