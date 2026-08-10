"use client";
import Page from '../components/Page';
import Style from '../components/Style';
import ResponseMessage from '../components/ResponseMessage';
import { Form, FormInput } from 'rgcompy';
import {
  useState,
  type ChangeEventHandler,
  type Dispatch,
  type SetStateAction,
} from 'react';
import { contactRequest } from '../lib/api/request';

type submissionResponseMessage = 'success' | 'failure' | null;

type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
  company: string;
};

export default function ContactPage() {
	const [showMessage, setShowMessage] = useState<submissionResponseMessage>(null)
  return (
    <Page
      container={{ classname: 'mt-[8rem] page-padded' }}
      content={
	<div>
		<ResponseMessage classname={`${showMessage ? `show ${showMessage}` : ``}`} text={showMessage === 'success' ? 'Message Sent' : 'Message Failed To Send'}/>
        	<MainSection classname={`${Style.Page} page-section`} setShowMessage={setShowMessage}/>
	</div>
      }
    />
  );
}

type MainSectionProps = {
  classname: string;
  setShowMessage: Dispatch<SetStateAction<submissionResponseMessage>>;
};

const MainSection = ({ classname, setShowMessage }: MainSectionProps) => {
  return (
    <div className={classname}>
      <h1 className={`${Style.H1} section-h1`}>Contact Me</h1>

      <p className={`${Style.P} section-p`}>
        Fill out the form below and let&apos;s connect.
      </p>

      <ContactForm setShowMessage={setShowMessage}/>
    </div>
  );
};

type ContactFormProps = {
	setShowMessage: Dispatch<SetStateAction<submissionResponseMessage>>;
}

const ContactForm = ({ setShowMessage }: ContactFormProps) => {
	const [loading, setLoading] = useState(false);

	const [formData, setFormData] = useState<ContactFormData>({
		name: '',
    		email: '',
    		subject: '',
    		message: '',
    		company: '',
  	});

  	const handleChange = createHandleChange(setFormData);
  	const { section, p, input } = setProps(handleChange);

  	const inputs = [
    	<FormInput
		key="name"
      		section={section}
      		p={{ ...p, text: 'Name: ' }}
      		input={{
        		...input,
        		name: 'name',
        		col: 1,
        		id: 'name-input',
        		value: formData.name,
      		}}
    	/>,

    <FormInput
      key="email"
      section={section}
      p={{ ...p, text: 'Email: ' }}
      input={{
        ...input,
        name: 'email',
        col: 1,
        id: 'email-input',
        value: formData.email,
      }}
    />,

    <FormInput
      key="subject"
      section={section}
      p={{ ...p, text: 'Subject: ' }}
      input={{
        ...input,
        name: 'subject',
        col: 1,
        id: 'subject-input',
        value: formData.subject,
      }}
    />,

    <FormInput
      key="message"
      section={section}
      p={{ ...p, text: 'Message: ' }}
      input={{
        ...input,
        element: 'textarea',
        id: 'message-input',
        col: 8,
        name: 'message',
        value: formData.message,
      }}
    />,

    <FormInput
      key="company"
      section={{ ...section, classname: 'hidden' }}
      p={{ ...p, text: 'Company: ' }}
      input={{
        ...input,
        name: 'company',
        col: 1,
        id: 'company-input',
        value: formData.company,
      }}
    />,
  ];

  return (
    <Form
      form={{
        classname: 'mt-[.5rem] form',
        id: 'form-contact',
      }}
      inputs={inputs}
      button={
        <button
          type="button"
          disabled={loading}
          onClick={() => handleClick(setLoading, setShowMessage, formData)}
          className={`${Style.Button} w-[100%] mt-[1rem] form-button`}
        >
          {loading ? 'Loading...' : 'Submit'}
        </button>
      }
    />
  );
};

function setProps(
  handleChange: ChangeEventHandler<
    HTMLInputElement | HTMLTextAreaElement
  >
) {
  const section = {
    classname:
      'flex justify-between border-b-[2px] border-b-[var(--primary)] form-section',
    id: '',
  };

  const p = {
    classname: `${Style.P} form-p`,
    id: '',
  };

  const input = {
    element: 'input' as const,
    type: 'text',
    classname: 'w-[100%] ml-[.5rem] text-white form-input',
    value: '',
    onChange: handleChange,
  };

  return { section, p, input };
}

function createHandleChange(
  setFormData: Dispatch<SetStateAction<ContactFormData>>
): ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement> {
  return (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };
}

async function handleClick(
  setLoading: Dispatch<SetStateAction<boolean>>,
  setShowMessage: Dispatch<
    SetStateAction<'success' | 'failure' | null>
  >,
  formData: ContactFormData
): Promise<void> {
  if (
    !formData.name ||
    !formData.email ||
    !formData.subject ||
    !formData.message
  ) {
    CompleteRequest(setShowMessage, 'failure');
    return;
  }

	if(formData.company !== ''){
		CompleteRequest(setShowMessage, 'failure')
		return;
	}

  try {
    setLoading(true);

    await contactRequest(formData);

    console.log('Successfully sent an email');

    CompleteRequest(setShowMessage, 'success');
  } catch (error: unknown) {
    CompleteRequest(setShowMessage, 'failure');
    console.error('Request failed', error);
  } finally {
    setLoading(false);
  }
}

function CompleteRequest(setShowMessage: Dispatch<SetStateAction<submissionResponseMessage>>, status: submissionResponseMessage){
	setTimeout(() => {
		setShowMessage(status);
		setTimeout(() => {
			setShowMessage(null);
		}, 3000)
	}, 1000)
}
