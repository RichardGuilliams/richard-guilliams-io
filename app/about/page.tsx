import PageSection from '../components/PageSection';
import Style from '../components/Style.ts';
import Page from '../components/Page';
import { Section, H } from 'rg-compy-client';
import {MetaData} from 'next/metadata';

const metadata: MetaData = {
	title: 'Richard Guilliams IO | About',
	description: 'website developer'
}

export default function About(){
	return(
		<Page
			container={{ classname: 'unset mt-[7rem] page-padded' }}
			content={
				<PageSection
					classname={Style.Section + ' relative mb-[8rem] m-[1rem] bg-[rgba(0,0,0,.65)] p-[2rem] page-section'}
					content={<Content/>}
					h={{ classname: Style.H1 + ' section-h1', type: '', text: 'About The Developer' }}	

				/>
			}
		/>
	)
}

const Content = () => {
	return (
		<div className={'content-section'}>
			<p className={Style.P + ' content-p'}>The journey of coding for me has been one of the most challenging and rewarding pursuits I have ever followed. In 2018 I began studying and practicing through youtube but suffered from the lack of structured curriculum.</p>
			<p className={Style.P + ' content-p'}>Eventually I would purchase a few courses from Udemy. Udemy is really where my skills began to grow. The structured coursed from my teacher Jonas Schmetdmann really helped me to understand the aspects of programming I was having a hard time with.</p>
			<p className={Style.P + ' content-p'}>Now I am proud to be able to help people give their business the digital edge it needs to maximize its potential and grow beyond what is believed to be possible.
			</p>
		</div>
	)
}
