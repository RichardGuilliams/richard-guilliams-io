"use client";

import { MetaData } from 'next/metadata';
import Page from '../components/Page';
import Style from '../components/Style';
import { Button } from 'rg-compy-client';
import react, { useState } from 'react';
import { contactRequest } from '../lib/api/request';

const metadata: MetaData = {
	title: 'Richard Guilliams IO | Contact',
	description: 'website developer'
}

export default function ContactPage(){
	return(
		<Page
			container={{classname: 'mt-[8rem]'}}
			content={<MainSection classname={Style.Page + ' ' + ''}/>}
		/>
	)
}

const MainSection = ({classname}) => {
	return(
		<div className={classname}>
			<h1 className={Style.H1}>Contact Me</h1>
			<p className={Style.P}>
				Fill out the form below and let's connect.
			</p>
			<ContactForm p={{ classname: Style.P}}/>
		</div>
	)
}

const ContactForm = () => {
	const [loading, setLoading] = useState(false);
	const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '', company: '' })

	function handleChange(
    		event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  	) {
    		const { name, value } = event.target;

    		setFormData((prev) => ({
      			...prev,
      			[name]: value,
    		}));
  	}


	async function handleClick(){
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

	const section = { classname: 'flex justify-between border-b-[2px] border-b-[var(--primary)]' }
	const p = { classname: Style.P, id: ''};
	const input = { element: 'input', type: 'text', classname: 'w-[100%] ml-[.5rem] text-white', value: '', onChange: handleChange}

	const inputs = [
		<FormInput section={section} p={{...p, text: 'Name: '}} input={{...input, name: 'name', id: 'name-input', value: formData.name}}/>,
		<FormInput section={section} p={{...p, text: 'Email: '}} input={{...input, name: 'email', id: 'email-input', value: formData.email}}/>,
		<FormInput section={section} p={{...p, text: 'Subject: '}} input={{...input, name: 'subject', id: 'subject-input', value: formData.subject}}/>,
		<FormInput section={section} p={{...p, text: 'Message: '}} input={{...input, element: 'textarea', id: 'message-input', col: 12, name: 'message', value: formData.message}}/>,
		<FormInput section={{...section, classname: 'hidden'}} p={{...p, text: 'Company: '}} input={{...input, name: 'company', id: 'company-input'}}/>
	]

	return(
		<Form 
			form={{ classname: 'mt-[.5rem]', id: 'form-contact' }}
			inputs={inputs}
			button={<button type='button' onClick={handleClick} className={Style.Button + ' ' + 'w-[100%] mt-[1rem]'}>{loading ? 'loading...' : 'Submit'}</button>}
		/>
	)
}

const Form = ({ form, inputs, button }) => {
	return(
		<form className={form.classname} id={form.id}>
			{inputs.map(input => (input))}
			{button}
		</form>
	)
}

const FormInput = ({ section, p, input }) => {
		if(!section) throw new Error('section is not defined: -> FormInput');
		if(!p) throw new Error('p is not defined: -> FormInput');
		if(!input) throw new Error('input is not defined: -> FormInput');

		const InputElement = input.element;
 
	return(
		<section className={section.classname} id={section.id}>
			<p className={p.classname}>{p.text}</p>
			<InputElement className={input.classname} name={input.name} onChange={input.onChange} id={input.id} rows={input.col}/>
		</section>	
	)
}
