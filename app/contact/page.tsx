"use client";

import { Metadata } from 'next';
import Page from '../components/Page';
import Style from '../components/Style';
import { Button, Form, FormInput } from 'rgcompy';
import react, { useState } from 'react';
import { contactRequest } from '../lib/api/request';

const metadata: Metadata = {
	title: 'Richard Guilliams IO | Contact',
	description: 'website developer'
}

export default function ContactPage(){
	return(
		<Page
			container={{classname: 'mt-[8rem] page-padded'}}
			content={<MainSection classname={Style.Page + ' ' + 'page-section'}/>}
		/>
	)
}

type MainSectionProps = {
	classname: string;
}

const MainSection = ({classname} : MainSectionProps) => {
	return(
		<div className={classname}>
			<h1 className={Style.H1 + ' section-h1'}>Contact Me</h1>
			<p className={Style.P + ' section-p'}>
				Fill out the form below and let's connect.
			</p>
			<ContactForm/>
		</div>
	)
}

const ContactForm = () => {
	const [loading, setLoading] = useState(false);
	const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '', company: '' })
	const handleChange = createHandleChange(setFormData)
	const { section, p, input } = setProps(handleChange);
	const inputs = [
		<FormInput section={section} p={{...p, text: 'Name: '}} input={{...input, name: 'name', id: 'name-input', value: formData.name}}/>,
		<FormInput section={section} p={{...p, text: 'Email: '}} input={{...input, name: 'email', id: 'email-input', value: formData.email}}/>,
		<FormInput section={section} p={{...p, text: 'Subject: '}} input={{...input, name: 'subject', id: 'subject-input', value: formData.subject}}/>,
		<FormInput section={section} p={{...p, text: 'Message: '}} input={{...input, element: 'textarea', id: 'message-input', col: 12, name: 'message', value: formData.message}}/>,
		<FormInput section={{...section, classname: 'hidden'}} p={{...p, text: 'Company: '}} input={{...input, name: 'company', id: 'company-input'}}/>
	]

	return(
		<Form 
			form={{ classname: 'mt-[.5rem] form', id: 'form-contact' }}
			inputs={inputs}
			button={<button type='button' onClick={() => handleClick(setLoading, formData)} className={Style.Button + ' ' + 'w-[100%] mt-[1rem] form-button'}>{loading ? 'loading...' : 'Submit'}</button>}
		/>
	)
}

function setProps(handleChange){
	const section = { classname: 'flex justify-between border-b-[2px] border-b-[var(--primary)] form-section', id:''}
	const p = { classname: Style.P + ' form-p', id: ''};
	const input = { element: 'input', type: 'text', classname: 'w-[100%] ml-[.5rem] text-white form-input', value: '', onChange: handleChange}
	return { section, p, input }

}

function createHandleChange(
	setFormData: React.Dispatch<React.SetStateAction<ContactFormData>>
) {
	return function handleChange(
		event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) {
		const { name, value } = event.target;

		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
	};
}

async function handleClick(setLoading, formData){
		try{
			setLoading(true);

			const data = await contactRequest(formData);

			console.log('Successfully sent an email');
		} catch (error){
			console.error('Request failed', error);
		} finally{
			setLoading(false);
		}
}
