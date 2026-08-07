import type { Metadata } from 'next';j
import Page from './components/Page';
import PageSection from './components/PageSection';
import Style from './components/Style';
import { Section, Background, Button, Footer, Header, H, List} from 'rgcompy';

export const metadata: Metadata = {
	title: 'Richard Guilliams IO | Websites For Small Businesses',
	description: 'websites, websites for small businesses, web developer, designer'
}

export default function Home() {
	return (
		<Page 
			content={
					<PageSection 
						classname={Style.Page + ' ' + 'page-section'}
						h={{type: 1, classname: Style.H1 + ' section-h1', text: "It's nice to know a website guy."}}
						content={<Content/>}
					/>
			}
			container={{classname: 'mt-[8rem] page-padded'}}
		/>
  	)
}

const Content = () => {
	const props = [
		{className: Style.P + ' section-p', content: "Hello, my name is Richard. I’m a full-stack web developer who builds websites that help local businesses look professional, and turn visitors into customers."},
		{className: Style.P + ' pb-[2rem] section-p', content: "From simple landing pages to full-scale websites with custom content management systems, payment processing, and more, I help put the power of the internet to work for your business."}
	]
	return(
		<>
			<List
				tag={'list-tag'}
				element={'p'}
				propsList={props}
			/>
			<Button 
				classname={Style.Button + ' section-button'}
				href='/contact'
				content={"Let's Build Something"} 
		        />
		</>
	)
}

