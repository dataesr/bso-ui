import {
  Breadcrumb,
  BreadcrumbItem,
  Col,
  Container,
  Row,
} from '@dataesr/react-dsfr';
import { FormattedMessage, useIntl } from 'react-intl';
import { useLocation } from 'react-router-dom';

import BannerNational from '../../../components/BannerNational';
import BSOChart from '../../../components/Charts';
import DataCardSection from '../../../components/DataCardsSection';
import Glossary from '../../../components/Glossary';
import GlossaryFormattedMessage from '../../../components/Glossary/GlossaryFormattedMessage';
import GraphNavigation from '../../../components/GraphNavigation';
import GraphContent from '../../../components/GraphNavigation/GraphContent';
import GraphItem from '../../../components/GraphNavigation/GraphItem';
import QuestionSection from '../../../components/question-section';
import ScrollTop from '../../../components/ScrollTop';
import GlossaryEntries from '../../../translations/glossary.json';
import { mobileButtonLabel } from '../../../utils/constants';
import { getCSSValue, isInProduction } from '../../../utils/helpers';
import useLang from '../../../utils/Hooks/useLang';

export default function NationalPublications() {
  const { lang } = useLang();
  const { pathname } = useLocation();
  const intl = useIntl();
  const blueSoft25 = getCSSValue('--blue-soft-25');
  const blueSoft50 = getCSSValue('--blue-soft-50');

  return (
    <Container fluid className='page'>
      <BannerNational
        selected='url.publications.general'
        title='app.baro-national.publications.title'
        iconId='icon-bsso-28'
      />
      <ScrollTop />
      <section className='content'>
        <Row>
          <Container>
            <Row>
              <Col n='12'>
                <Breadcrumb>
                  <BreadcrumbItem href='/' className='underline'>
                    {intl.formatMessage({
                      id: 'app.header.nav.baro-national-accueil',
                    })}
                  </BreadcrumbItem>
                  <BreadcrumbItem href='#' className='bold'>
                    {intl.formatMessage({
                      id: 'app.baro-national.publications.title',
                    })}
                  </BreadcrumbItem>
                </Breadcrumb>
                <h1 className='contentTitle marianne-bold mb-32'>
                  <FormattedMessage id='app.baro-national.publications.title' />
                </h1>
                <p>
                  <GlossaryFormattedMessage
                    intlKey='app.baro-national.intro'
                    glossaryKeys={['acces-ouvert', 'publication-fr']}
                  />
                </p>
              </Col>
            </Row>
          </Container>
          <Glossary entries={GlossaryEntries} />
          <DataCardSection lang={lang} />
        </Row>
        <Row>
          <GraphNavigation mobileTitleIntl={mobileButtonLabel[lang][pathname]}>
            {/* Général */}
            <GraphItem
              __TYPE='GraphItem'
              mainLabel={intl.formatMessage({ id: 'app.publi.general' })}
              paths={['/publications/general']}
              links={[
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.go-to-page',
                  }),
                  href: {
                    en: '/publications/general?id=general.dynamique-ouverture',
                    fr: '/publications/general?id=general.dynamique-ouverture',
                  },
                },
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.dynamique',
                  }),
                  href: {
                    en: '/publications/general?id=general.dynamique-ouverture',
                    fr: '/publications/general?id=general.dynamique-ouverture',
                  },
                },
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.voies',
                  }),
                  href: {
                    en: '/publications/general?id=general.voies-ouverture',
                    fr: '/publications/general?id=general.voies-ouverture',
                  },
                },
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.genres',
                  }),
                  href: {
                    en: '/publications/general?id=general.genres-ouverture',
                    fr: '/publications/general?id=general.genres-ouverture',
                  },
                },
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.langues',
                  }),
                  href: {
                    en: '/publications/general?id=general.langues-ouverture',
                    fr: '/publications/general?id=general.langues-ouverture',
                  },
                },
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.hal',
                  }),
                  href: {
                    en: '/publications/general?id=general.hal',
                    fr: '/publications/general?id=general.hal',
                  },
                },
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.lpr',
                  }),
                  href: {
                    en: '/publications/general?id=general.lpr',
                    fr: '/publications/general?id=general.lpr',
                  },
                },
              ]}
            >
              <GraphContent>
                <QuestionSection
                  anchorId='general.dynamique-ouverture'
                  backgroundColor={blueSoft50}
                  glossaryKeys={['embargo', 'barriere-mobile']}
                  intlKey='app.national-publi.general.dynamique-ouverture'
                >
                  <BSOChart id='publi.general.dynamique-ouverture.chart-taux-ouverture' />
                  <BSOChart id='publi.general.dynamique-ouverture.chart-evolution-proportion' />
                </QuestionSection>
                <QuestionSection
                  anchorId='general.voies-ouverture'
                  backgroundColor={blueSoft25}
                  glossaryKeys={['archive-ouverte']}
                  intlKey='app.national-publi.general.voies-ouverture'
                >
                  <BSOChart id='publi.general.voies-ouverture.chart-repartition-publications' />
                  <BSOChart id='publi.general.voies-ouverture.chart-repartition-taux' />
                </QuestionSection>
                <QuestionSection
                  anchorId='general.genres-ouverture'
                  backgroundColor={blueSoft50}
                  glossaryKeys={['preprints']}
                  intlKey='app.national-publi.general.genres-ouverture'
                >
                  <BSOChart id='publi.general.genres-ouverture.chart-repartition-genres' />
                  <BSOChart id='publi.general.genres-ouverture.chart-evolution-proportion' />
                </QuestionSection>
                <QuestionSection
                  anchorId='general.langues-ouverture'
                  backgroundColor={blueSoft25}
                  intlKey='app.national-publi.general.langues-ouverture'
                >
                  <BSOChart id='publi.general.langues-ouverture.chart-repartition-publications' />
                  <BSOChart
                    id='publi.general.langues.chart-publications-by-year'
                    isDisplayed={!isInProduction()}
                  />
                </QuestionSection>
                <QuestionSection
                  anchorId='general.hal'
                  backgroundColor={blueSoft25}
                  intlKey='app.national-publi.general.hal'
                >
                  <iframe
                    height={lang === 'fr' ? '860' : '836'}
                    id='publi.general.dynamique-ouverture.chart-taux-ouverture'
                    src={`../integration/${lang}/publi.general.dynamique-ouverture.chart-taux-ouverture?useHalId=true`}
                    title='publi.general.dynamique-ouverture.chart-taux-ouverture'
                    width='100%'
                  />
                </QuestionSection>
                <QuestionSection
                  anchorId='general.lpr'
                  backgroundColor={blueSoft25}
                  intlKey='app.national-publi.general.lpr'
                >
                  <BSOChart id='publi.general.dynamique-ouverture.chart-taux-ouverture-article' />
                  <BSOChart
                    id='publi.general.dynamique-ouverture.chart-taux-ouverture-book'
                    isDisplayed={!isInProduction()}
                  />
                </QuestionSection>
              </GraphContent>
            </GraphItem>

            {/* Disciplines */}
            <GraphItem
              __TYPE='GraphItem'
              paths={['/publications/disciplines', '/publications/fields']}
              mainLabel={intl.formatMessage({
                id: 'app.publi.disciplines',
              })}
              links={[
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.go-to-page',
                  }),
                  href: {
                    en: '/publications/fields?id=disciplines.dynamique-ouverture',
                    fr: '/publications/disciplines?id=disciplines.dynamique-ouverture',
                  },
                },
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.disciplines.dynamique',
                  }),
                  href: {
                    en: '/publications/fields?id=disciplines.dynamique-ouverture',
                    fr: '/publications/disciplines?id=disciplines.dynamique-ouverture',
                  },
                },
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.disciplines.voies',
                  }),
                  href: {
                    en: '/publications/fields?id=disciplines.voies-ouverture',
                    fr: '/publications/disciplines?id=disciplines.voies-ouverture',
                  },
                },
              ]}
            >
              <GraphContent>
                <QuestionSection
                  anchorId='disciplines.dynamique-ouverture'
                  backgroundColor={blueSoft50}
                  intlKey='app.national-publi.disciplines.dynamique-ouverture'
                >
                  <BSOChart id='publi.disciplines.dynamique-ouverture.chart-taux-ouverture' />
                  <BSOChart id='publi.disciplines.dynamique-ouverture.chart-evolution-taux-ouverture' />
                </QuestionSection>

                <QuestionSection
                  anchorId='disciplines.voies-ouverture'
                  backgroundColor={blueSoft50}
                  glossaryKeys={['archive-ouverte', 'pmc']}
                  intlKey='app.national-publi.disciplines.voies-ouverture'
                >
                  <BSOChart id='publi.disciplines.voies-ouverture.chart-repartition-publications' />
                  <BSOChart id='publi.publishers.type-ouverture.chart-by-classifications' />
                  <BSOChart id='publi.disciplines.voies-ouverture.chart-evolution-comparaison-types-hebergement' />
                </QuestionSection>
              </GraphContent>
            </GraphItem>

            {/* Editeurs */}
            <GraphItem
              __TYPE='GraphItem'
              paths={['/publications/editeurs', '/publications/publishers']}
              mainLabel={intl.formatMessage({ id: 'app.publi.editeurs' })}
              links={[
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.go-to-page',
                  }),
                  href: {
                    en: '/publications/publishers?id=publishers.dynamique-ouverture',
                    fr: '/publications/editeurs?id=publishers.dynamique-ouverture',
                  },
                },
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.editeurs.dynamique',
                  }),
                  href: {
                    en: '/publications/publishers?id=publishers.dynamique-ouverture',
                    fr: '/publications/editeurs?id=publishers.dynamique-ouverture',
                  },
                },
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.editeurs.modele',
                  }),
                  href: {
                    en: '/publications/publishers?id=publishers.type-ouverture',
                    fr: '/publications/editeurs?id=publishers.type-ouverture',
                  },
                },
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.editeurs.politique',
                  }),
                  href: {
                    en: '/publications/publishers?id=publishers.politiques-ouverture',
                    fr: '/publications/editeurs?id=publishers.politiques-ouverture',
                  },
                },
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.editeurs.revues',
                  }),
                  href: {
                    en: '/publications/publishers?id=publishers.poids-revues',
                    fr: '/publications/editeurs?id=publishers.poids-revues',
                  },
                },
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.editeurs.licences',
                  }),
                  href: {
                    en: '/publications/publishers?id=publishers.repartition-licences',
                    fr: '/publications/editeurs?id=publishers.repartition-licences',
                  },
                },
                {
                  href: {
                    en: '/publications/publishers?id=publishers.couts-publication',
                    fr: '/publications/editeurs?id=publishers.couts-publication',
                  },
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.editeurs.frais',
                  }),
                },
              ]}
            >
              <GraphContent>
                <QuestionSection
                  anchorId='publishers.dynamique-ouverture'
                  backgroundColor={blueSoft50}
                  intlKey='app.national-publi.publishers.dynamique-ouverture'
                >
                  <BSOChart id='publi.publishers.dynamique-ouverture.chart-taux-ouverture' />
                  <BSOChart id='publi.publishers.dynamique-ouverture.chart-evolution-proportion' />
                </QuestionSection>

                <QuestionSection
                  anchorId='publishers.type-ouverture'
                  backgroundColor={blueSoft25}
                  glossaryKeys={[
                    'apc',
                    'gold-full-apc',
                    'hybrid',
                    'diamond',
                    'barriere-mobile',
                  ]}
                  intlKey='app.national-publi.publishers.type-ouverture'
                >
                  <BSOChart id='publi.publishers.type-ouverture.chart-repartition-modeles' />
                  <BSOChart id='publi.publishers.type-ouverture.chart-evolution-repartition' />
                  <BSOChart id='publi.publishers.type-ouverture.chart-by-classifications-publishers' />
                </QuestionSection>

                <QuestionSection
                  anchorId='publishers.politiques-ouverture'
                  backgroundColor={blueSoft50}
                  glossaryKeys={[
                    'loi-republique-numerique',
                    'archive-ouverte',
                    'embargo',
                    'hal',
                  ]}
                  intlKey='app.national-publi.publishers.politiques-ouverture'
                >
                  <BSOChart id='publi.publishers.politiques-ouverture.chart-classement' />
                  <BSOChart id='publi.publishers.politiques-ouverture.chart-comparaison' />
                </QuestionSection>

                <QuestionSection
                  anchorId='publishers.poids-revues'
                  backgroundColor={blueSoft25}
                  glossaryKeys={['predatory', 'list-beall']}
                  intlKey='app.national-publi.publishers.poids-revues'
                >
                  <BSOChart
                    id='publi.publishers.poids-revues.chart-repartition'
                    isDisplayed={!isInProduction()}
                  />
                  <BSOChart
                    id='publi.publishers.poids-editeurs.chart-evolution-repartition'
                    isDisplayed={!isInProduction()}
                  />
                </QuestionSection>

                <QuestionSection
                  anchorId='publishers.repartition-licences'
                  backgroundColor={blueSoft50}
                  glossaryKeys={['licence']}
                  intlKey='app.national-publi.publishers.repartition-licences'
                >
                  <BSOChart id='publi.publishers.repartition-licences.chart-repartition' />
                  <BSOChart id='publi.publishers.repartition-licences.chart-classement' />
                </QuestionSection>

                <QuestionSection
                  anchorId='publishers.couts-publication'
                  backgroundColor={blueSoft25}
                  glossaryKeys={['apc', 'diamond', 'debusqapc']}
                  intlKey='app.national-publi.publishers.couts-publication'
                >
                  <BSOChart
                    id='publi.publishers.couts-publication.chart-depenses-estimees'
                    isDisplayed={!isInProduction()}
                  />
                  <BSOChart id='publi.publishers.couts-publication.chart-distribution' />
                  <BSOChart
                    id='publi.publishers.couts-publication.chart-distribution-par-annee'
                    isDisplayed={!isInProduction()}
                  />
                </QuestionSection>
              </GraphContent>
            </GraphItem>

            {/* Archives ouvertes */}
            <GraphItem
              __TYPE='GraphItem'
              paths={['/publications/archives', '/publications/repositories']}
              mainLabel={intl.formatMessage({ id: 'app.publi.archives' })}
              links={[
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.go-to-page',
                  }),
                  href: {
                    en: '/publications/repositories?id=repositories.dynamique-ouverture',
                    fr: '/publications/archives?id=repositories.dynamique-ouverture',
                  },
                },
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.archives.dynamique',
                  }),
                  href: {
                    en: '/publications/repositories?id=repositories.dynamique-ouverture',
                    fr: '/publications/archives?id=repositories.dynamique-ouverture',
                  },
                },
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.archives.utilisees',
                  }),
                  href: {
                    en: '/publications/repositories?id=repositories.plus-utilisees',
                    fr: '/publications/archives?id=repositories.plus-utilisees',
                  },
                },
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.archives.depot',
                  }),
                  href: {
                    en: '/publications/repositories?id=repositories.dynamique-depot',
                    fr: '/publications/archives?id=repositories.dynamique-depot',
                  },
                  isDisplayed: !isInProduction(),
                },
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.archives.hal',
                  }),
                  href: {
                    en: '/publications/repositories?id=repositories.dynamique-hal',
                    fr: '/publications/archives?id=repositories.dynamique-hal',
                  },
                },
              ]}
            >
              <GraphContent>
                <QuestionSection
                  anchorId='repositories.dynamique-ouverture'
                  backgroundColor={blueSoft50}
                  glossaryKeys={['archive-ouverte', 'anr', 'preprints']}
                  intlKey='app.national-publi.repositories.dynamique-ouverture'
                >
                  <BSOChart id='publi.repositories.dynamique-ouverture.chart-taux-ouverture' />
                  <BSOChart id='publi.repositories.dynamique-ouverture.chart-evolution-proportion' />
                </QuestionSection>

                <QuestionSection
                  anchorId='repositories.plus-utilisees'
                  backgroundColor={blueSoft25}
                  glossaryKeys={['pmc', 'hal']}
                  intlKey='app.national-publi.repositories.plus-utilisees'
                >
                  <BSOChart id='publi.repositories.plus-utilisees.chart-nombre-documents' />
                </QuestionSection>

                <QuestionSection
                  anchorId='repositories.dynamique-depot'
                  backgroundColor={blueSoft50}
                  intlKey='app.national-publi.repositories.dynamique-depot'
                  isDisplayed={!isInProduction()}
                >
                  <BSOChart id='publi.repositories.dynamique-depot.chart-nombre-documents-depots' />
                </QuestionSection>

                <QuestionSection
                  anchorId='repositories.dynamique-hal'
                  backgroundColor={blueSoft25}
                  glossaryKeys={['hal']}
                  intlKey='app.national-publi.repositories.dynamique-hal'
                >
                  <BSOChart id='publi.repositories.dynamique-hal.chart-couverture-hal' />
                </QuestionSection>
              </GraphContent>
            </GraphItem>

            {/* Financements */}
            <GraphItem
              __TYPE='GraphItem'
              paths={['/publications/financements', '/publications/fundings']}
              mainLabel={intl.formatMessage({
                id: 'app.publi.fundings',
              })}
              links={[
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.go-to-page',
                  }),
                  href: {
                    en: '/publications/fundings?id=fundings.chart-taux-ouverture',
                    fr: '/publications/financements?id=fundings.chart-taux-ouverture',
                  },
                },
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.fundings.anr',
                  }),
                  href: {
                    en: '/publications/fundings?id=fundings.chart-taux-ouverture',
                    fr: '/publications/financements?id=fundings.chart-taux-ouverture',
                  },
                },
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.fundings.anses',
                  }),
                  href: {
                    en: '/publications/fundings?id=fundings.chart-taux-ouverture',
                    fr: '/publications/financements?id=fundings.chart-taux-ouverture',
                  },
                },
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.fundings.inca',
                  }),
                  href: {
                    en: '/publications/fundings?id=fundings.chart-taux-ouverture',
                    fr: '/publications/financements?id=fundings.chart-taux-ouverture',
                  },
                },
              ]}
              isDisplayed={!isInProduction()}
            >
              <GraphContent isDisplayed={!isInProduction()}>
                <QuestionSection
                  anchorId='fundings.anr'
                  backgroundColor={blueSoft50}
                  intlKey='app.publi.navigation.fundings.anr'
                >
                  <iframe
                    height='716'
                    id='publi.general.impact-financement.chart-taux-ouverture'
                    src={`../integration/${lang}/publi.general.impact-financement.chart-taux-ouverture?bsoLocalAffiliation=00rbzpz17&displayTitle=false&lastObservationYear=latest`}
                    title='publi.general.impact-financement.chart-taux-ouverture'
                    width='100%'
                  />
                  <iframe
                    height='716'
                    id='publi.general.impact-financement.chart-business-model'
                    src={`../integration/${lang}/publi.general.impact-financement.chart-business-model?bsoLocalAffiliation=00rbzpz17&displayTitle=false&lastObservationYear=latest`}
                    title='publi.general.impact-financement.chart-business-model'
                    width='100%'
                  />
                  <iframe
                    height='788'
                    id='publi.general.impact-financement.chart-repartition-financements'
                    src={`../integration/${lang}/publi.general.impact-financement.chart-repartition-financements?bsoLocalAffiliation=00rbzpz17&displayTitle=false&lastObservationYear=latest`}
                    title='publi.general.impact-financement.chart-repartition-financements'
                    width='100%'
                  />
                  <iframe
                    height='716'
                    id='publi.general.impact-financement.chart-repartition-taux'
                    src={`../integration/${lang}/publi.general.impact-financement.chart-repartition-taux?bsoLocalAffiliation=00rbzpz17&displayTitle=false&lastObservationYear=latest`}
                    title='publi.general.impact-financement.chart-repartition-taux'
                    width='100%'
                  />
                </QuestionSection>

                <QuestionSection
                  anchorId='fundings.anses'
                  backgroundColor={blueSoft50}
                  intlKey='app.publi.navigation.fundings.anses'
                >
                  <iframe
                    height='716'
                    id='publi.general.impact-financement.chart-taux-ouverture'
                    src={`../integration/${lang}/publi.general.impact-financement.chart-taux-ouverture?bsoLocalAffiliation=130012024&displayTitle=false&lastObservationYear=latest`}
                    title='publi.general.impact-financement.chart-taux-ouverture'
                    width='100%'
                  />
                  <iframe
                    height='716'
                    id='publi.general.impact-financement.chart-business-model'
                    src={`../integration/${lang}/publi.general.impact-financement.chart-business-model?bsoLocalAffiliation=130012024&displayTitle=false&lastObservationYear=latest`}
                    title='publi.general.impact-financement.chart-business-model'
                    width='100%'
                  />
                  <iframe
                    height='716'
                    id='publi.general.impact-financement.chart-repartition-financements'
                    src={`../integration/${lang}/publi.general.impact-financement.chart-repartition-financements?bsoLocalAffiliation=130012024&displayTitle=false&lastObservationYear=latest`}
                    title='publi.general.impact-financement.chart-repartition-financements'
                    width='100%'
                  />
                  <iframe
                    height='716'
                    id='publi.general.impact-financement.chart-repartition-taux'
                    src={`../integration/${lang}/publi.general.impact-financement.chart-repartition-taux?bsoLocalAffiliation=130012024&displayTitle=false&lastObservationYear=latest`}
                    title='publi.general.impact-financement.chart-repartition-taux'
                    width='100%'
                  />
                </QuestionSection>

                <QuestionSection
                  anchorId='fundings.inca'
                  backgroundColor={blueSoft50}
                  intlKey='app.publi.navigation.fundings.inca'
                >
                  <iframe
                    height='716'
                    id='publi.general.impact-financement.chart-taux-ouverture'
                    src={`../integration/${lang}/publi.general.impact-financement.chart-taux-ouverture?bsoLocalAffiliation=03m8vkq32&displayTitle=false&lastObservationYear=latest`}
                    title='publi.general.impact-financement.chart-taux-ouverture'
                    width='100%'
                  />
                  <iframe
                    height='716'
                    id='publi.general.impact-financement.chart-business-model'
                    src={`../integration/${lang}/publi.general.impact-financement.chart-business-model?bsoLocalAffiliation=03m8vkq32&displayTitle=false&lastObservationYear=latest`}
                    title='publi.general.impact-financement.chart-business-model'
                    width='100%'
                  />
                  <iframe
                    height='716'
                    id='publi.general.impact-financement.chart-repartition-financements'
                    src={`../integration/${lang}/publi.general.impact-financement.chart-repartition-financements?bsoLocalAffiliation=03m8vkq32&displayTitle=false&lastObservationYear=latest`}
                    title='publi.general.impact-financement.chart-repartition-financements'
                    width='100%'
                  />
                  <iframe
                    height='716'
                    id='publi.general.impact-financement.chart-repartition-taux'
                    src={`../integration/${lang}/publi.general.impact-financement.chart-repartition-taux?bsoLocalAffiliation=03m8vkq32&displayTitle=false&lastObservationYear=latest`}
                    title='publi.general.impact-financement.chart-repartition-taux'
                    width='100%'
                  />
                </QuestionSection>
              </GraphContent>
            </GraphItem>

            {/* Integrité */}
            <GraphItem
              __TYPE='GraphItem'
              paths={['/publications/integrite', '/publications/integrity']}
              mainLabel={intl.formatMessage({
                id: 'app.publi.integrity',
              })}
              links={[
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.go-to-page',
                  }),
                  href: {
                    en: '/publications/integrity?id=integrity.retractions',
                    fr: '/publications/integrite?id=integrity.retractions',
                  },
                },
              ]}
              isDisplayed={!isInProduction()}
            >
              <GraphContent isDisplayed={!isInProduction()}>
                <QuestionSection
                  anchorId='integrity.retractions'
                  backgroundColor={blueSoft50}
                  intlKey=''
                >
                  <BSOChart id='publi.others.retractions.chart-by-year' />
                  <BSOChart id='publi.others.retractions.chart-by-field' />
                  <BSOChart id='publi.others.retractions.chart-by-publisher' />
                  <BSOChart id='publi.others.retractions.chart-by-nature' />
                  <BSOChart id='publi.others.retractions.chart-by-reason' />
                </QuestionSection>
              </GraphContent>
            </GraphItem>

            {/* A décider */}
            <GraphItem
              __TYPE='GraphItem'
              paths={['/publications/a-decider', '/publications/to-be-decided']}
              mainLabel={intl.formatMessage({
                id: 'app.publi.to-be-decided',
              })}
              links={[
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.go-to-page',
                  }),
                  href: {
                    en: '/publications/to-be-decided?id=to-be-decided.international-collaborations',
                    fr: '/publications/a-decider?id=to-be-decided.international-collaborations',
                  },
                },
              ]}
              isDisplayed={!isInProduction()}
            >
              <GraphContent isDisplayed={!isInProduction()}>
                <QuestionSection
                  anchorId='to-be-decided.international-collaborations'
                  backgroundColor={blueSoft50}
                  intlKey=''
                >
                  <BSOChart id='publi.others.preprints.chart-by-year' />
                  <BSOChart id='publi.others.preprints.chart-by-field' />
                  <BSOChart id='publi.others.preprints.chart-by-publisher' />
                  <BSOChart id='publi.others.collaborations.international-collaborations' />
                  <BSOChart id='publi.publishers.dynamique-ouverture-journals.chart-taux-ouverture' />
                  <BSOChart id='publi.others.sources.publications-by-source' />
                  <BSOChart id='publi.others.hal-no-doi.hal-no-doi-by-field' />
                  <BSOChart id='publi.others.hal-no-doi.hal-no-doi-by-field-by-year' />
                </QuestionSection>
              </GraphContent>
            </GraphItem>

            {/* Frais de publication */}
            <GraphItem
              __TYPE='GraphItem'
              paths={['/publications/apc']}
              mainLabel={intl.formatMessage({
                id: 'app.publi.apc',
              })}
              links={[
                {
                  label: intl.formatMessage({
                    id: 'app.publi.navigation.go-to-page',
                  }),
                  href: {
                    en: '/publications/apc?id=apc.general',
                    fr: '/publications/apc?id=apc.general',
                  },
                },
              ]}
              isDisplayed={!isInProduction()}
            >
              <GraphContent isDisplayed={!isInProduction()}>
                <QuestionSection
                  anchorId='apc.general'
                  backgroundColor={blueSoft50}
                  ctas={['https://www.sirisacademic.com/']}
                  intlKey='app.public.apc.general'
                >
                  <BSOChart id='publi.apc.evolution' />
                  <BSOChart id='publi.apc.read-and-publish' />
                  <BSOChart id='publi.apc.inflation' />
                  <BSOChart id='publi.apc.fields' />
                </QuestionSection>
              </GraphContent>
            </GraphItem>
          </GraphNavigation>
        </Row>
      </section>
    </Container>
  );
}
