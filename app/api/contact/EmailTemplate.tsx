const EmailTemplate = {};

EmailTemplate.Contact = ({name, subject, email, message}) => {
	return(
		<div>
			<h2>Business Inquiry For Richard Guilliams IO</h2>
			<p><strong>Name</strong>: {name}</p>
			<p><strong>Email</strong>: {email}</p>
			<p><strong>Subject</strong>: {subject}</p>
			<hr/>
			<h3><strong>Message</strong>: </h3>
			<p>{message}</p>
			<hr/>
		</div>
	)
}

export default EmailTemplate;
