"use client";
import Page from '../components/Page';
import Style from '../components/Style';
import { Form, FormInput } from 'rgcompy';
import {
  useState,
  type ChangeEventHandler,
  type Dispatch,
  type SetStateAction,
} from 'react';
import { contactRequest } from '../lib/api/request';

type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
  company: string;
};

export default function ContactPage() {
  return (
    <Page
      container={{ classname: 'mt-[8rem] page-padded' }}
      content={
        <MainSection classname={`${Style.Page} page-section`} />
      }
    />
  );
}

type MainSectionProps = {
  classname: string;
};

const MainSection = ({ classname }: MainSectionProps) => {
  return (
    <div className={classname}>
      <h1 className={`${Style.H1} section-h1`}>Contact Me</h1>

      <p className={`${Style.P} section-p`}>
        Fill out the form below and let&apos;s connect.
      </p>

      <ContactForm />
    </div>
  );
};

const ContactForm = () => {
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
        col: 12,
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
          onClick={() => handleClick(setLoading, formData)}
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
  formData: ContactFormData
): Promise<void> {
  try {
    setLoading(true);

    await contactRequest(formData);

    console.log('Successfully sent an email');
  } catch (error: unknown) {
    console.error('Request failed', error);
  } finally {
    setLoading(false);
  }
}
