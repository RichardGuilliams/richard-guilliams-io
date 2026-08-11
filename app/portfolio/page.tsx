import Page from '../components/Page'
import PageSection from '../components/PageSection'
import Style from '../components/Style';
import { Card, Background, Exists } from 'rgcompy';
import type { Metadata } from 'next';

const metadata: Metadata = {
	title: 'Richard Guilliams IO | Portfolio',
	description: 'website developer'
}

export default function Portfolio({  }){
	return(
		<Page
			container={{classname: 'mt-[7rem] page-padded'}}
			content={
				<PageSection 
					classname={Style.Page + ' ' + 'page-section'}
					h={{ type: 1, classname: Style.H1 + ' section-h1', text: 'Portfolio'}}
					content={<Content/>}
				/>
			}
		/>
	)
}

const Content = () => {
	return(
		<div className='container-p'>
			<p className="container-p pad-bottom">Welcome to my portfolio. Here you can find links to my github, projects I have worked on and more.</p>
			<Intro/>
		</div>
	)
}
const Intro = () => {
	const styles = {
		container: {classname:'container'},
		h3: {classname:'container-h3'},
		p: {classname: 'container-p'},
		span: {classname:'container-span'},
		a: {classname:'container-a'}	
	};


	const makeh3 = (content: string) => { return{ classname: 'container-h3', content: content}}
	const makespan = (content: string) => { return{ classname: 'container-span', content: content}}
	const makea = (href: string, content: string) => { return{ classname: 'container-a', href: href, content: content}}

	return(
		<div className='portfolio-section'>
			<div>
				<h2 className='container-h2'>Repositories</h2>
				<Section 
					container={styles.container} 
					h3={makeh3('Github')}
					p={{classname: 'container-p', content: 'Checkout my Github and explore some the codebases I have worked on.'}}
					span={makespan('Github: ')}
					a={makea('https://github.com/richardguilliams?tab=repositories', 'https://github.com/RichardGuilliams')}
				/>
				<Section 
					container={styles.container} 
					h3={makeh3('Resume')}
					p={{classname: 'container-p', content: 'My resume is always up to date with my latest and most reputable contributions'}}
					span={makespan('Resume: ')}
					a={makea('https://docs.google.com/document/d/1mK8XXkqa-dlVAAqU48OADHpiyzOGhxBkgqETVghh4HY/edit?usp=sharing', 'Click Here To View Resume')}
				/>
			</div>
			<div>
				<h2 className='container-h2'>Credentials</h2>
				<CertificateCard 
					h3={'Frontend Certificate'}
					p={'My Javascript skills help bring sites to life'}
					a={{href: 'https://www.udemy.com/certificate/UC-815ce826-16de-4cdb-97fa-8e4bf3c4d896/', content:'View Certificate Here'}}
				/>
				<CertificateCard 
					h3={'Backend Certificate'}
					p={'NodeJS allows me to use javascript to build back-end architecture with the webs favorite language.'}
					a={{href: 'https://www.udemy.com/certificate/UC-1e5ff929-5671-4be0-b82c-727d8f6d3a5d/', content:'View Certificate Here'}}
				/>
			</div>
			<div>
				<h2 className='container-h2'>Projects</h2>
				<p className='pad-bottom'>My codebase is updated constantly. Currently I'm in the act of reworking my old portfolio projects to release them under the latest and greatest industry standards. Until then, their domains are currently inactive. I apologize for the inconvenience.</p>
				<CertificateCard
					h3={'RGCompy'}
					p={'RGCompy is one of my prize projects. It is a typescript component library developed and released as a public npm package.'}
					a={{href: 'https://github.com/RichardGuilliams/rg-compy', content: 'Check out the Repo'}}
				/>
				<CertificateCard
					h3={'Natours'}
					p={'Natours was a fun project and really brought my understanding of backend architecture to the next level.'}
					a={{href: 'https://github.com/RichardGuilliams/natours', content: 'Check out the repo'}}
				/>
				<CertificateCard
					h3={'Forkify'}
					p={'Through building forkify, my understanding of crud operations, api calls have been polished.'}
					a={{href: 'https://github.com/RichardGuilliams/forkify', content: 'Check out the repo'}}
				/>
			</div>
		</div>
	)
}

type CertificateCardProps = {
	h3: string;
	p: string;
	a: {
		href: string;
		content: string;
	};
}

const CertificateCard = ({ h3, p, a }: CertificateCardProps) => {
	return (
		<div className='container pad-bottom'>
			<h3 className='container-h3'>{h3}</h3>
			<p className='container-p'>{p}</p>
			<a className='container-a' href={a.href} target='_blank' rel='noopener noreferer'>{a.content}</a>
		</div>
	)
}

type SectionProps = {
	container: { classname: string; };
	h3: { classname: string; content: string; };
	p: { classname: string; content: string; };
	a: { classname: string; content: string; href: string; };
	span: { classname: string; content: string; };
}

const Section = ({ container, h3, p, span, a }: SectionProps) => {
	return(
		<div className={container.classname}>
			<h3 className={h3.classname}>{h3.content}</h3>
			<p className={p.classname}>{p.content}</p>
			<p className={p.classname}><span className={span.classname}>{span.content}</span> <a className={a.classname} href={a.href}>{a.content}</a></p>
		</div>
	)
}
