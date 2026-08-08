import type { Metadata } from 'next';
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
						h={{type: 1, classname: Style.H1 + ' section-h1', text: "Hello, my name is Richard"}}
						content={<Content/>}
					/>
			}
			container={{classname: 'mt-[8rem] page-padded'}}
		/>
  	)
}

const Content = () => {
	const props = [
		{className: Style.P + ' section-p', content: "I design and build powerful web technologies that connect brands to their audiences"},
		{className: Style.P + ' pb-[2rem] section-p', content: "From small websites, restful api design and more, I can help get your networking needs met."}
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

