import MetaData from 'next';
import Page from './components/Page';
import PageSection from './components/PageSection';
import Style from './components/Style';
import { Section, Background, Button, Footer, Header, H, List} from 'rg-compy-client';

export const metadata: MetaData = {
	title: 'Richard Guilliams IO | Websites For Small Businesses',
	description: 'websites, websites for small businesses, web developer, designer'
}

export default function Home() {
	return (
		<Page 
			content={
				<div>
					<PageSection 
						classname={Style.Page}
						h={{type: '1', classname: Style.H1, text: "It's nice to know a website guy."}}
						content={<Content/>}
					/>
				</div>
			}
			container={{classname: 'mt-[8rem]'}}
		/>
  	)
}

const Content = () => {
	const props = [
		{className: Style.P, content: "Hello, my name is Richard. I’m a full-stack web developer who builds websites that help local businesses look professional, and turn visitors into customers."},
		{className: Style.P + ' pb-[2rem]', content: "From simple landing pages to full-scale websites with custom content management systems, payment processing, and more, I help put the power of the internet to work for your business."}
	]
	return(
		<>
			<List
				element={'p'}
				propsList={props}
			/>
			<Button 
				classname={Style.Button}
				href='/contact'
				content={"Let's Build Something"} 
		        />
		</>
	)
}

