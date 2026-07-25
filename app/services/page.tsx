import Page from '../components/Page'
import PageSection from '../components/PageSection'
import Style from '../components/Style';
import { Card, Background, Exists } from 'rg-compy-client';
import MetaData from 'next/metadata';

const metadata: MetaData = {
	title: 'Richard Guilliams IO | Contact',
	description: 'website developer'
}

export default function ServicesPage(){
	return(
			<Page
				container={{classname: 'mt-[7rem] page-padded'}}
				content={<div>
						<PageSection 
							classname={Style.Section + ' ' + 'sticky flex flex-col page-section'}
							h={{ type: '1', classname: Style.H1 + ' page-header', text: 'Services'}}
							content={<Content/>}
						/>

					</div>
				}
				
			/>
	)
}

const Content = () => {
	return(
		<div className='-z-1 section-content'>
			<p className={Style.P + ' font-bold section-p'}>I offer a variety of services to help give your business the digital high ground.</p>
			{createCards()}
		</div>
	)
}

function createCards(){
	const cards = createServiceList();

	return cards.map(card => ( <div key={card.props.h2.text + '-card'}>
		{card}
	</div> ))
}

function createServiceList(){
	const createContainerProps = (addons) => ({ classname: Style.Card.Container + ' ' + Exists(' ', addons)})
	const createButtonProps = (href) => ({ href: href, text: 'Learn More', classname: Style.Card.Button + ' card-button'});
	const createH2Props = (text) => ({ classname: Style.H2 + ' card-h2', text });
	const createPProps = (text) => ({ classname: Style.P + ' card-p', text});
	const createBackgroundImageProps = (href) => ({ classname: Style.Card.Background, href })	

	const LandingPage = <Card
		container={createContainerProps('mt-[2rem] card-container')}
		h2={createH2Props('Landing Page')}
		p={createPProps('A Single Page Site can do wonders for a businesses reputation and acts as a great starting point for a full site when your companies budget allows for it.')}
		button={createButtonProps('/contact?subject=landing-page')}
		backgroundImage={createBackgroundImageProps()}
	/>

	const FullWebsite = <Card
		container={createContainerProps()}
		h2={createH2Props('Full Website')}
		p={createPProps('A Single Page Site can do wonders for a businesses reputation and acts as a great starting point for a full site when your companies budget allows for it.')}
		button={createButtonProps('/contact?subject=full-website')}
		backgroundImage={createBackgroundImageProps()}
	/>

	const Maintenance = <Card
		container={createContainerProps()}
		h2={createH2Props('Maintenance')}
		p={createPProps('A Single Page Site can do wonders for a businesses reputation and acts as a great starting point for a full site when your companies budget allows for it.')}
		button={createButtonProps('/contact?subject=maintenance')}
		backgroundImage={createBackgroundImageProps()}
	/>

	const Diagnostics = <Card
		container={createContainerProps()}
		h2={createH2Props('Diagnostics')}
		p={createPProps('A Single Page Site can do wonders for a businesses reputation and acts as a great starting point for a full site when your companies budget allows for it.')}
		button={createButtonProps('/contact?subject=diagnostics')}
		backgroundImage={createBackgroundImageProps()}
	/>

	const SEO = <Card
		container={createContainerProps()}
		h2={createH2Props('SEO')}
		p={createPProps('A Single Page Site can do wonders for a businesses reputation and acts as a great starting point for a full site when your companies budget allows for it.')}
		button={createButtonProps('/contact?subject=seo')}
		backgroundImage={createBackgroundImageProps()}
	/>

	return [LandingPage, FullWebsite, Maintenance, Diagnostics, SEO];
}
