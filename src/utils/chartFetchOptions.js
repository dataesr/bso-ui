import { ES_STUDIES_API_SOURCES } from '../config/config';
import {
  getPublicationYearFromObservationSnap,
  getURLSearchParams,
} from './helpers';

/**
 *
 * @param key
 * @param domain
 * @param parameters
 * @returns {*|{}}
 */
export default function getFetchOptions({
  domain = null,
  key,
  objectType = [],
  parameters = [],
}) {
  const lastObservationClinicalTrials =
    process.env.REACT_APP_LAST_OBSERVATION_CLINICAL_TRIALS;

  const allOptions = {
    publicationRate: ([
      observationSnap,
      needlePublisher = '*',
      oaHostType = '*',
      genreType = [
        'journal-article',
        'proceedings',
        'book-chapter',
        'book',
        'preprint',
      ],
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              wildcard: { 'publisher_dissemination.keyword': needlePublisher },
            },
            {
              wildcard: {
                [`oa_details.${observationSnap}.oa_host_type`]: oaHostType,
              },
            },
            {
              terms: {
                'genre.keyword': genreType,
              },
            },
          ],
        },
      },
      aggs: {
        by_publication_year: {
          terms: {
            field: 'year',
            size: 15,
          },
          aggs: {
            by_is_oa: {
              terms: {
                field: `oa_details.${observationSnap}.is_oa`,
              },
            },
          },
        },
      },
    }),
    publicationRateDiscipline: ([observationSnap, disciplineField]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                year: getPublicationYearFromObservationSnap(observationSnap),
              },
            },
          ],
        },
      },
      aggs: {
        by_discipline: {
          terms: {
            field: `${disciplineField}.keyword`,
            size: 25,
          },
          aggs: {
            by_is_oa: {
              terms: {
                field: `oa_details.${observationSnap}.is_oa`,
              },
            },
          },
        },
      },
    }),
    publicationRateAffiliation: ([observationSnap, affiliationField]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                year: getPublicationYearFromObservationSnap(observationSnap),
              },
            },
          ],
        },
      },
      aggs: {
        by_affiliation: {
          terms: {
            field: `${affiliationField}.keyword`,
            size: 25,
          },
          aggs: {
            by_is_oa: {
              terms: {
                field: `oa_details.${observationSnap}.is_oa`,
              },
            },
          },
        },
      },
    }),
    publicationRateRangUtile: ([observationSnap]) => ({
      size: 0,
      aggs: {
        by_publication_year: {
          terms: {
            field: 'year',
            size: 15,
          },
          aggs: {
            by_author_useful_rank_fr: {
              terms: {
                field: 'author_useful_rank_fr',
              },
              aggs: {
                by_is_oa: {
                  terms: {
                    field: `oa_details.${observationSnap}.is_oa`,
                  },
                },
              },
            },
          },
        },
      },
    }),
    publicationRatePays: ([observationSnap]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                year: getPublicationYearFromObservationSnap(observationSnap),
              },
            },
            { term: { author_useful_rank_fr: true } },
          ],
        },
      },
      aggs: {
        by_country: {
          terms: {
            field: 'detected_countries.keyword',
            size: 21,
          },
          aggs: {
            by_is_oa: {
              terms: {
                field: `oa_details.${observationSnap}.is_oa`,
              },
            },
          },
        },
      },
    }),
    repositoriesHisto: ([observationSnap]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              range: {
                year: {
                  gte:
                    getPublicationYearFromObservationSnap(observationSnap) - 4,
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_repository: {
          terms: {
            field: `oa_details.${observationSnap}.repositories.keyword`,
            exclude: ['pdfs.semanticscholar.org', 'edpsciences.org'],
            size: 150,
          },
          aggs: {
            by_year: {
              terms: {
                field: 'year',
                size: 15,
              },
            },
          },
        },
      },
    }),
    couvertureHAL: ([observationSnap]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                [`oa_details.${observationSnap}.repositories.keyword`]: 'HAL',
              },
            },
          ],
        },
      },
      aggs: {
        by_publication_year: {
          terms: {
            field: 'year',
            size: 15,
          },
        },
      },
    }),
    couvertureAllRepo: ([observationSnap]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                [`oa_details.${observationSnap}.oa_host_type`]: 'repository',
              },
            },
          ],
        },
      },
      aggs: {
        by_publication_year: {
          terms: {
            field: 'year',
            size: 15,
          },
        },
      },
    }),
    disciplinesHisto: ([observationSnap, disciplineField]) => ({
      size: 0,
      aggs: {
        by_discipline: {
          terms: {
            field: `${disciplineField}.keyword`,
            size: 25,
          },
          aggs: {
            by_year: {
              terms: {
                field: 'year',
                size: 15,
              },
              aggs: {
                by_is_oa: {
                  terms: {
                    field: `oa_details.${observationSnap}.is_oa`,
                  },
                },
              },
            },
          },
        },
      },
    }),
    disciplinesVoies: ([observationSnap, disciplineField, fieldY]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                year: getPublicationYearFromObservationSnap(observationSnap),
              },
            },
          ],
        },
      },
      aggs: {
        by_discipline: {
          terms: {
            field: `${disciplineField}.keyword`,
            size: 25,
          },
          aggs: {
            by_oa_host_type: {
              terms: {
                field: fieldY,
              },
            },
          },
        },
      },
    }),
    disciplinesVoiesEvolutions: ([observationSnap, disciplineField]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                year: getPublicationYearFromObservationSnap(observationSnap),
              },
            },
          ],
        },
      },
      aggs: {
        by_discipline: {
          terms: {
            field: `${disciplineField}.keyword`,
            size: 25,
          },
          aggs: {
            by_oa_colors: {
              terms: {
                field: `oa_details.${observationSnap}.oa_colors.keyword`,
              },
            },
          },
        },
      },
    }),
    publication: () => ({
      size: 0,
      aggs: {
        publication_count: {
          cardinality: {
            field: 'id.keyword',
            precision_threshold: 1000,
          },
        },
      },
    }),
    these: () => ({
      size: 0,
      aggs: {
        publication_count: {
          cardinality: {
            field: 'id.keyword',
            precision_threshold: 1000,
          },
        },
      },
    }),
    sponsorsTypesList: ([studyType]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
          ],
        },
      },
      aggs: {
        by_sponsor_type: {
          terms: {
            field: 'lead_sponsor_type.keyword',
            size: 10000,
          },
        },
      },
    }),
    sponsorsList: ([studyType, yearMin, yearMax]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              term: {
                'status.keyword': 'Completed',
              },
            },
            {
              range: {
                study_completion_year: {
                  gte: yearMin,
                  lte: yearMax,
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_sponsor: {
          terms: {
            field: 'lead_sponsor_normalized.keyword',
            size: 100,
          },
        },
      },
    }),
    sponsorsRorList: ([studyType, yearMin, yearMax]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              term: {
                'status.keyword': 'Completed',
              },
            },
            {
              range: {
                study_completion_year: {
                  gte: yearMin,
                  lte: yearMax,
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_sponsor: {
          terms: {
            field: 'ror_lead_sponsor_normalized.keyword',
            size: 100,
          },
        },
      },
    }),
    publisher: () => ({
      size: 0,
      aggs: {
        publisher_count: {
          cardinality: {
            field: 'publisher_dissemination.keyword',
            precision_threshold: 10,
          },
        },
      },
    }),
    scientificFieldList: ([observationSnap]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                year: getPublicationYearFromObservationSnap(observationSnap),
              },
            },
          ],
        },
      },
      aggs: {
        by_discipline: {
          terms: {
            field: 'bso_classification.keyword',
            size: 50,
          },
        },
      },
    }),
    publishersList: ([observationSnap]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                year: getPublicationYearFromObservationSnap(observationSnap),
              },
            },
          ],
        },
      },
      aggs: {
        by_publisher: {
          terms: {
            field: 'publisher_dissemination.keyword',
            exclude: ['Research Square'],
            size: 200,
          },
        },
      },
    }),
    journalsList: ([observationSnap]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                year: getPublicationYearFromObservationSnap(observationSnap),
              },
            },
          ],
        },
      },
      aggs: {
        by_journal: {
          terms: {
            field: 'journal_issn_l.keyword',
            size: 1000,
          },
        },
      },
    }),
    publishersTypesHisto: ([observationSnap]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                [`oa_details.${observationSnap}.oa_host_type`]: 'publisher',
              },
            },
            {
              term: {
                'genre.keyword': 'journal-article',
              },
            },
          ],
        },
      },
      aggs: {
        by_year: {
          terms: {
            field: 'year',
            size: 15,
          },
          aggs: {
            by_oa_colors: {
              terms: {
                field: `oa_details.${observationSnap}.oa_colors_with_priority_to_publisher.keyword`,
              },
            },
          },
        },
      },
    }),
    publishersPolitiqueHisto: ([observationSnap]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                year: getPublicationYearFromObservationSnap(observationSnap),
              },
            },
            { exists: { field: `oa_details.${observationSnap}` } },
          ],
        },
      },
      aggs: {
        by_publisher: {
          terms: {
            field: 'publisher_dissemination.keyword',
            exclude: ['Cold Spring Harbor Laboratory', 'Research Square'],
            size: 25,
          },
          aggs: {
            by_oa_colors: {
              terms: {
                field: `oa_details.${observationSnap}.oa_colors_with_priority_to_publisher.keyword`,
              },
            },
          },
        },
      },
    }),
    publishersPolitiqueBulle: ([observationSnap]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                year: getPublicationYearFromObservationSnap(observationSnap),
              },
            },
            { exists: { field: `oa_details.${observationSnap}` } },
          ],
        },
      },
      aggs: {
        by_publisher: {
          terms: {
            field: 'publisher_dissemination.keyword',
            exclude: ['Cold Spring Harbor Laboratory', 'Research Square'],
            size: 20,
          },
          aggs: {
            by_oa_colors: {
              terms: {
                field: `oa_details.${observationSnap}.oa_colors.keyword`,
              },
            },
          },
        },
      },
    }),
    publishersLicence: ([observationSnap, needlePublisher = '*']) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                year: getPublicationYearFromObservationSnap(observationSnap),
              },
            },
            {
              term: {
                [`oa_details.${observationSnap}.oa_host_type`]: 'publisher',
              },
            },
            {
              wildcard: { 'publisher_dissemination.keyword': needlePublisher },
            },
          ],
        },
      },
      aggs: {
        by_is_oa: {
          terms: {
            field: `oa_details.${observationSnap}.is_oa`,
          },
          aggs: {
            by_licence: {
              terms: {
                field: `oa_details.${observationSnap}.licence_publisher.keyword`,
              },
            },
          },
        },
        by_publisher: {
          terms: {
            field: 'publisher_dissemination.keyword',
            size: 25,
          },
          aggs: {
            by_licence: {
              terms: {
                field: `oa_details.${observationSnap}.licence_publisher.keyword`,
              },
            },
          },
        },
      },
    }),
    apcYear: ([observationSnap, needle]) => ({
      size: 0,
      query: {
        bool: {
          filter: [{ wildcard: { 'publisher_dissemination.keyword': needle } }],
        },
      },
      aggs: {
        by_year: {
          terms: {
            field: 'year',
            size: 15,
          },
          aggs: {
            by_oa_colors: {
              terms: {
                field: `oa_details.${observationSnap}.oa_colors.keyword`,
              },
              aggs: {
                apc: {
                  sum: {
                    field: 'amount_apc_EUR',
                  },
                },
              },
            },
          },
        },
      },
    }),
    apcHistogram: ([observationSnap, needle]) => ({
      size: 0,
      query: {
        bool: {
          filter: [{ wildcard: { 'publisher_dissemination.keyword': needle } }],
        },
      },
      aggs: {
        by_year: {
          terms: {
            field: 'year',
            size: 15,
          },
          aggs: {
            by_oa_colors: {
              terms: {
                field: `oa_details.${observationSnap}.oa_colors.keyword`,
              },
              aggs: {
                apc: {
                  histogram: {
                    field: 'amount_apc_EUR',
                    interval: 250,
                    hard_bounds: {
                      min: 0,
                      max: 6000,
                    },
                    extended_bounds: {
                      min: 0,
                    },
                  },
                },
              },
            },
          },
        },
      },
    }),
    apcPercentile: ([observationSnap, needle]) => ({
      size: 0,
      query: {
        bool: {
          filter: [{ wildcard: { 'publisher_dissemination.keyword': needle } }],
        },
      },
      aggs: {
        by_year: {
          terms: {
            field: 'year',
            size: 15,
          },
          aggs: {
            by_oa_colors: {
              terms: {
                field: `oa_details.${observationSnap}.oa_colors.keyword`,
              },
              aggs: {
                apc: {
                  percentiles: {
                    field: 'amount_apc_EUR',
                  },
                },
              },
            },
          },
        },
      },
    }),
    predatory: ([
      lastObservationSnap,
      minPublicationDate = 2013,
      size = 15,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              range: {
                year: {
                  gte: minPublicationDate,
                  lte: getPublicationYearFromObservationSnap(
                    lastObservationSnap,
                  ),
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_year: {
          terms: {
            field: 'year',
            size,
          },
          aggs: {
            by_predatory: {
              terms: {
                field: 'journal_or_publisher_in_bealls_list',
              },
            },
          },
        },
      },
    }),
    predatoryPublishers: ([
      lastObservationSnap,
      minPublicationDate = 2013,
      size = 15,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              range: {
                year: {
                  gte: minPublicationDate,
                  lte: getPublicationYearFromObservationSnap(
                    lastObservationSnap,
                  ),
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_year: {
          terms: {
            field: 'year',
            size,
          },
          aggs: {
            by_predatory: {
              terms: {
                field: 'journal_or_publisher_in_bealls_list',
              },
              aggs: {
                by_publisher: {
                  terms: {
                    field: 'publisher_normalized.keyword',
                    size: 2,
                  },
                },
              },
            },
          },
        },
      },
    }),
    journal: () => ({
      size: 0,
      aggs: {
        journal_count: {
          cardinality: {
            field: 'journal_issn_l.keyword',
            precision_threshold: 10,
          },
        },
      },
    }),
    repository: ([observationSnap]) => ({
      size: 0,
      aggs: {
        repositories_count: {
          cardinality: {
            field: `oa_details.${observationSnap}.repositories.keyword`,
            precision_threshold: 10,
          },
        },
      },
    }),
    repositoriesList: ([observationSnap]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                year: getPublicationYearFromObservationSnap(observationSnap),
              },
            },
            {
              term: {
                [`oa_details.${observationSnap}.oa_host_type`]: 'repository',
              },
            },
          ],
        },
      },
      aggs: {
        by_repository: {
          terms: {
            field: `oa_details.${observationSnap}.repositories.keyword`,
            exclude: [
              'pdfs.semanticscholar.org',
              'edpsciences.org',
              'theses.fr',
            ],
            size: 25,
          },
        },
      },
    }),
    obsDates: () => ({
      size: 0,
      aggs: {
        observation_dates_count: {
          cardinality: {
            field: 'observation_dates.keyword',
          },
        },
      },
    }),
    observationSnaps: () => ({
      size: 0,
      aggs: {
        observation_dates: {
          terms: { field: 'observation_dates.keyword', size: 100 },
        },
      },
    }),
    interventional: () => ({
      size: 0,
      aggs: {
        study_type: {
          terms: { field: 'study_type.keyword' },
        },
      },
    }),
    observational: () => ({
      size: 0,
      aggs: {
        study_type: {
          terms: { field: 'study_type.keyword' },
        },
      },
    }),
    studiesDynamiqueSponsor: ([studyType, yearMin, yearMax]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              term: {
                'status.keyword': 'Completed',
              },
            },
            {
              range: {
                study_completion_year: {
                  gte: yearMin,
                  lte: yearMax,
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_sponsor: {
          terms: {
            field: 'lead_sponsor_normalized.keyword',
            size: 50,
          },
          aggs: {
            by_type: {
              terms: {
                field: 'lead_sponsor_type.keyword',
              },
              aggs: {
                by_has_result: {
                  terms: {
                    field: `results_details.${lastObservationClinicalTrials}.has_results_or_publications`,
                    missing: false,
                  },
                },
              },
            },
          },
        },
      },
    }),
    studiesDynamiqueOuverture: ([
      studyType,
      yearMin,
      yearMax,
      observationSnap,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              term: {
                'status.keyword': 'Completed',
              },
            },
            {
              range: {
                study_completion_year: {
                  gte: yearMin,
                  lte: yearMax,
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_sponsor_type: {
          terms: {
            field: 'lead_sponsor_type.keyword',
          },
          aggs: {
            by_has_result: {
              terms: {
                field: `results_details.${observationSnap}.has_results_or_publications`,
                missing: false,
              },
            },
          },
        },
      },
    }),
    studiesDynamiqueOuvertureSponsor: ([
      studyType,
      sponsor,
      bsoLocalAffiliation,
      sponsorType,
      yearMin,
      yearMax,
      observationSnap,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              term: {
                'status.keyword': 'Completed',
              },
            },
            {
              range: {
                study_completion_year: {
                  gte: yearMin,
                  lte: yearMax,
                },
              },
            },
            {
              wildcard: {
                'lead_sponsor_normalized.keyword': sponsor,
              },
            },
            {
              wildcard: {
                'bso_local_affiliations.keyword': bsoLocalAffiliation.replace('https://ror.org/', '').toLowerCase(),
              },
            },
            {
              wildcard: {
                'lead_sponsor_type.keyword': sponsorType,
              },
            },
          ],
        },
      },
      aggs: {
        by_has_result: {
          terms: {
            field: `results_details.${observationSnap}.has_results_or_publications`,
            missing: false,
          },
        },
      },
    }),
    studiesDynamiqueOuvertureWithin1Year: ([
      studyType,
      sponsorType,
      bsoLocalAffiliation,
      yearMin,
      yearMax,
      observationSnap,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              term: {
                'status.keyword': 'Completed',
              },
            },
            {
              wildcard: {
                'lead_sponsor_type.keyword': sponsorType,
              },
            },
            {
              wildcard: {
                'bso_local_affiliations.keyword': bsoLocalAffiliation.replace('https://ror.org/', '').toLowerCase(),
              },
            },
            {
              range: {
                study_completion_year: {
                  gte: yearMin,
                  lte: yearMax,
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_sponsor_type: {
          terms: {
            field: 'lead_sponsor_type.keyword',
          },
          aggs: {
            by_has_results_within_1_year: {
              terms: {
                field: `results_details.${observationSnap}.has_results_or_publications_within_1y`,
                missing: false,
              },
              aggs: {
                by_completion_year: {
                  terms: {
                    field: 'study_completion_year',
                    size: 30,
                  },
                },
              },
            },
          },
        },
      },
    }),
    studiesDynamiqueOuvertureWithin1YearSponsor: ([
      studyType,
      sponsor,
      bsoLocalAffiliation,
      yearMin,
      yearMax,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              term: {
                'status.keyword': 'Completed',
              },
            },
            {
              range: {
                study_completion_year: {
                  gte: yearMin,
                  lte: yearMax,
                },
              },
            },
            {
              wildcard: {
                'lead_sponsor_normalized.keyword': sponsor,
              },
            },
            {
              wildcard: {
                'bso_local_affiliations.keyword': bsoLocalAffiliation.replace('https://ror.org/', '').toLowerCase(),
              },
            },
          ],
        },
      },
      aggs: {
        by_has_results_within_1_year: {
          terms: {
            field: `results_details.${lastObservationClinicalTrials}.has_results_or_publications_within_1y`,
            missing: false,
          },
        },
      },
    }),
    studiesDynamiqueOuvertureWithin3Years: ([
      studyType,
      sponsorType,
      bsoLocalAffiliation,
      yearMin,
      yearMax,
      observationSnap,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              term: {
                'status.keyword': 'Completed',
              },
            },
            {
              wildcard: {
                'lead_sponsor_type.keyword': sponsorType,
              },
            },
            {
              wildcard: {
                'bso_local_affiliations.keyword': bsoLocalAffiliation.replace('https://ror.org/', '').toLowerCase(),
              },
            },
            {
              range: {
                study_completion_year: {
                  gte: yearMin,
                  lte: yearMax,
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_sponsor_type: {
          terms: {
            field: 'lead_sponsor_type.keyword',
          },
          aggs: {
            by_has_results_within_3_years: {
              terms: {
                field: `results_details.${observationSnap}.has_results_or_publications_within_3y`,
                missing: false,
              },
              aggs: {
                by_completion_year: {
                  terms: {
                    field: 'study_completion_year',
                    size: 30,
                  },
                },
              },
            },
          },
        },
      },
    }),
    studiesResultsTypeDiffusion: ([
      studyType,
      sponsorType,
      yearMin,
      yearMax,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              term: {
                'status.keyword': 'Completed',
              },
            },
            {
              range: {
                study_completion_year: {
                  gte: yearMin,
                  lte: yearMax,
                },
              },
            },
            {
              wildcard: {
                'lead_sponsor_type.keyword': sponsorType,
              },
            },
          ],
        },
      },
      aggs: {
        by_has_result: {
          terms: {
            field: `results_details.${lastObservationClinicalTrials}.has_results`,
            missing: false,
          },
          aggs: {
            by_has_publications_result: {
              terms: {
                field: `results_details.${lastObservationClinicalTrials}.has_publications_result`,
                missing: false,
              },
            },
          },
        },
      },
    }),
    studiesResultsTypeDiffusionTypeIntervention: ([
      studyType,
      sponsorType,
      yearMin,
      yearMax,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              range: {
                study_completion_year: {
                  gte: yearMin,
                  lte: yearMax,
                },
              },
            },
            {
              term: {
                'status.keyword': 'Completed',
              },
            },
            {
              wildcard: {
                'lead_sponsor_type.keyword': sponsorType,
              },
            },
          ],
        },
      },
      aggs: {
        by_intervention_type: {
          terms: {
            field: 'intervention_type.keyword',
            size: 30,
          },
          aggs: {
            by_has_result: {
              terms: {
                field: `results_details.${lastObservationClinicalTrials}.has_results`,
                missing: false,
              },
              aggs: {
                by_has_publications_result: {
                  terms: {
                    field: `results_details.${lastObservationClinicalTrials}.has_publications_result`,
                    missing: false,
                  },
                },
              },
            },
          },
        },
      },
    }),
    studiesResultsPlanPartage: ([studyType, sponsorType]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              wildcard: {
                'lead_sponsor_type.keyword': sponsorType,
              },
            },
          ],
        },
      },
      aggs: {
        by_year: {
          terms: {
            field: 'study_start_year',
            size: 10,
          },
          aggs: {
            by_ipd: {
              terms: {
                field: 'ipd_sharing.keyword',
                missing: 'NA',
              },
            },
          },
        },
      },
    }),
    studiesPromoteursImpactPaysLeadSponsor: ([studyType]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              term: {
                'status.keyword': 'Completed',
              },
            },
          ],
        },
      },
      aggs: {
        by_year: {
          terms: {
            field: 'study_completion_year',
            size: 30,
          },
          aggs: {
            by_fr_only: {
              terms: {
                field: 'french_location_only',
              },
              aggs: {
                by_sponsor_type: {
                  terms: {
                    field: 'lead_sponsor_type.keyword',
                  },
                  aggs: {
                    by_has_result_or_publi: {
                      terms: {
                        field: `results_details.${lastObservationClinicalTrials}.has_results_or_publications`,
                        missing: false,
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    }),
    studiesPromoteursImpactPays: ([studyType, sponsorType]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              wildcard: {
                'lead_sponsor_type.keyword': sponsorType,
              },
            },
            {
              term: {
                'status.keyword': 'Completed',
              },
            },
          ],
        },
      },
      aggs: {
        by_country: {
          terms: {
            field: 'location_country.keyword',
            size: 11,
          },
          aggs: {
            by_has_result_or_publi: {
              terms: {
                field: `results_details.${lastObservationClinicalTrials}.has_results_or_publications`,
                missing: false,
              },
            },
          },
        },
      },
    }),
    studiesResultsPublicationsOa: ([studyType, sponsorType]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              term: {
                'status.keyword': 'Completed',
              },
            },
            {
              wildcard: {
                'lead_sponsor_type.keyword': sponsorType,
              },
            },
          ],
        },
      },
      aggs: {
        by_year: {
          terms: {
            field: 'study_completion_year',
            size: 30,
          },
          aggs: {
            by_has_publications: {
              terms: {
                field: `results_details.${lastObservationClinicalTrials}.has_publications_result`,
                missing: false,
              },
              aggs: {
                by_oa: {
                  terms: {
                    field: `results_details.${lastObservationClinicalTrials}.publication_access`,
                  },
                },
              },
            },
          },
        },
      },
    }),
    publishersByClassifications: ([observationSnap]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                year: getPublicationYearFromObservationSnap(observationSnap),
              },
            },
            {
              term: {
                'genre.keyword': 'journal-article',
              },
            },
          ],
        },
      },
      aggs: {
        by_classifications: {
          terms: {
            field: 'bso_classification.keyword',
            size: 50,
          },
          aggs: {
            by_oa_colors: {
              terms: {
                field: `oa_details.${observationSnap}.oa_colors_with_priority_to_publisher.keyword`,
              },
            },
          },
        },
      },
    }),
    publishersByClassificationsByPublishers: ([observationSnap]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                year: getPublicationYearFromObservationSnap(observationSnap),
              },
            },
            {
              term: {
                [`oa_details.${observationSnap}.oa_host_type`]: 'publisher',
              },
            },
            {
              term: {
                'genre.keyword': 'journal-article',
              },
            },
          ],
        },
      },
      aggs: {
        by_classifications: {
          terms: {
            field: 'bso_classification.keyword',
            size: 50,
          },
          aggs: {
            by_oa_colors: {
              terms: {
                field: `oa_details.${observationSnap}.oa_colors_with_priority_to_publisher.keyword`,
              },
            },
          },
        },
      },
    }),
    publiCardData: ([observationSnap]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                year: getPublicationYearFromObservationSnap(observationSnap),
              },
            },
            {
              exists: { field: `oa_details.${observationSnap}` },
            },
          ],
        },
      },
      aggs: {
        by_is_oa: {
          terms: {
            field: `oa_details.${observationSnap}.is_oa`,
          },
        },
        by_oa_colors: {
          terms: {
            field: `oa_details.${observationSnap}.oa_colors.keyword`,
          },
          aggs: {
            apc: {
              sum: {
                field: 'amount_apc_EUR',
              },
            },
          },
        },
        by_journal_article: {
          filter: {
            term: {
              'genre.keyword': 'journal-article',
            },
          },
          aggs: {
            by_oa_colors_with_priority_to_publisher: {
              terms: {
                field: `oa_details.${observationSnap}.oa_colors_with_priority_to_publisher.keyword`,
              },
            },
          },
        },
        by_repositories: {
          terms: {
            field: `oa_details.${observationSnap}.repositories.keyword`,
            size: 15,
          },
        },
        by_oa_host_type: {
          terms: {
            field: `oa_details.${observationSnap}.oa_host_type.keyword`,
          },
        },
        by_genre: {
          terms: {
            field: 'genre.keyword',
          },
          aggs: {
            by_is_oa: {
              terms: {
                field: `oa_details.${observationSnap}.is_oa`,
              },
            },
          },
        },
      },
    }),
    oaHostType: ([
      lastObservationSnap,
      fieldY,
      fieldX = 'year',
      minPublicationDate = 2013,
      size = 15,
      missing = 'N/A',
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              range: {
                year: {
                  gte: minPublicationDate,
                  lte: getPublicationYearFromObservationSnap(
                    lastObservationSnap,
                  ),
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_publication_year: {
          terms: {
            field: fieldX,
            size,
          },
          aggs: {
            by_oa_host_type: {
              terms: {
                field: fieldY,
                missing,
              },
            },
          },
        },
      },
    }),
    oaPublicationType: ([lastObservationSnap]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              wildcard: {
                [`oa_details.${lastObservationSnap}.oa_host_type`]: '*',
              },
            },
          ],
        },
      },
      aggs: {
        by_year: {
          terms: {
            field: 'year',
            size: 15,
          },
          aggs: {
            by_type: {
              terms: {
                field: 'genre.keyword',
              },
              aggs: {
                by_oa: {
                  terms: {
                    field: `oa_details.${lastObservationSnap}.is_oa`,
                  },
                },
              },
            },
          },
        },
      },
    }),
    declarationRate: ([lastObservationSnap, bsoLocalAffiliation, agency]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              range: {
                year: {
                  gte: 2016,
                  lte: getPublicationYearFromObservationSnap(
                    lastObservationSnap,
                  ),
                },
              },
            },
            {
              terms: {
                'grants.agency.keyword': agency.split(','),
              },
            },
            {
              terms: {
                'bso_local_affiliations.keyword': [bsoLocalAffiliation],
              },
            },
          ],
        },
      },
      aggs: {
        by_agency: {
          terms: {
            field: 'grants.agency.keyword',
          },
          aggs: {
            by_funding_year: {
              terms: {
                field: 'grants.funding_year',
                size: 50,
              },
              aggs: {
                by_publication_year: {
                  terms: {
                    field: 'year',
                    size: 50,
                  },
                  aggs: {
                    by_is_oa: {
                      terms: {
                        field: `oa_details.${lastObservationSnap}.is_oa`,
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    }),
    subAgencies: ([lastObservationSnap, bsoLocalAffiliation, agency]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              range: {
                year: {
                  gte: 2016,
                  lte: getPublicationYearFromObservationSnap(
                    lastObservationSnap,
                  ),
                },
              },
            },
            {
              terms: {
                'grants.agency.keyword': agency.split(','),
              },
            },
            {
              terms: {
                'bso_local_affiliations.keyword': [bsoLocalAffiliation],
              },
            },
          ],
        },
      },
      aggs: {
        by_sub_agency: {
          terms: {
            field: 'grants.sub_agency.keyword',
          },
        },
      },
    }),
    openingRateGrant: ([observationSnap, queryFilter]) => ({
      size: 0,
      query: {
        bool: {
          filter: queryFilter,
        },
      },
      aggs: {
        by_publication_year: {
          terms: {
            field: 'year',
            size: 15,
          },
          aggs: {
            by_is_oa: {
              terms: {
                field: `oa_details.${observationSnap}.is_oa`,
              },
            },
          },
        },
      },
    }),
    openingRateAllGrant: ([observationSnap]) => ({
      size: 0,
      aggs: {
        by_agency: {
          terms: {
            field: 'grants.agency.keyword',
            missing: 'Sans financement déclaré',
            exclude: ['ANR DOS'],
            size: 20,
          },
          aggs: {
            by_publication_year: {
              terms: {
                field: 'year',
                size: 15,
              },
              aggs: {
                by_is_oa: {
                  terms: {
                    field: `oa_details.${observationSnap}.is_oa`,
                  },
                },
              },
            },
          },
        },
      },
    }),
    openingType: ([lastObservationSnap, field, splitField]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                year: getPublicationYearFromObservationSnap(
                  lastObservationSnap,
                ),
              },
            },
          ],
        },
      },
      aggs: {
        by_is_oa: {
          terms: {
            field: `oa_details.${lastObservationSnap}.${field}`,
            order: { _key: 'asc' },
          },
          aggs: {
            by_publication_split: {
              terms: {
                field: `${splitField}`,
              },
            },
          },
        },
      },
    }),
    studiesTrajectoires: ([studyType, yearMin, yearMax]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              terms: {
                'lead_sponsor_type.keyword': ['academique', 'industriel'],
              },
            },
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              term: {
                'status.keyword': 'Completed',
              },
            },
            {
              range: {
                study_completion_year: {
                  gte: yearMin,
                  lte: yearMax,
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_status: {
          terms: {
            field: 'status_simplified.keyword',
          },
          aggs: {
            by_has_results: {
              terms: {
                field: `results_details.${lastObservationClinicalTrials}.has_results_or_publications`,
                missing: false,
              },
              aggs: {
                by_has_publications_result: {
                  terms: {
                    field: `results_details.${lastObservationClinicalTrials}.has_publications_result`,
                    missing: false,
                  },
                  aggs: {
                    by_has_publication_oa: {
                      terms: {
                        field: `results_details.${lastObservationClinicalTrials}.has_publication_oa`,
                        missing: false,
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    }),
    affiliationsList: ([observationSnap]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                year: getPublicationYearFromObservationSnap(observationSnap),
              },
            },
          ],
        },
      },
      aggs: {
        by_affiliation: {
          terms: {
            field: 'french_affiliations_types.keyword',
            size: 10000,
          },
        },
      },
    }),
    studiesCaracteristiquesQuandEvolution: ([studyType, sponsorType]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              wildcard: {
                'lead_sponsor_type.keyword': sponsorType,
              },
            },
          ],
        },
      },
      aggs: {
        by_year: {
          terms: {
            field: 'study_start_year',
            size: 25,
          },
          aggs: {
            by_submission_temporality: {
              terms: {
                field: 'submission_temporality.keyword',
              },
            },
          },
        },
      },
    }),
    studiesCaracteristiquesQuandRepartition: ([
      delayField,
      studyType,
      sponsorType,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              wildcard: {
                'lead_sponsor_type.keyword': sponsorType,
              },
            },
          ],
        },
      },
      aggs: {
        delay_submission_start: {
          histogram: {
            field: delayField,
            interval: 30,
          },
        },
      },
    }),
    studiesCaracteristiquesQuandDistribution: ([
      delayField,
      studyType,
      sponsorType,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              wildcard: {
                'lead_sponsor_type.keyword': sponsorType,
              },
            },
          ],
        },
      },
      aggs: {
        by_year: {
          terms: {
            field: 'study_start_year',
            size: 20,
          },
          aggs: {
            delay_submission_start_perc: {
              percentiles: {
                field: delayField,
              },
            },
          },
        },
      },
    }),
    studiesCaracteristiquesDureeChartNombre: ([studyType, sponsorType]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              wildcard: {
                'lead_sponsor_type.keyword': sponsorType,
              },
            },
            {
              term: {
                'status.keyword': 'Completed',
              },
            },
            {
              range: {
                delay_start_completion: {
                  gte: 0,
                },
              },
            },
          ],
        },
      },
      aggs: {
        delay_start_completion: {
          histogram: {
            field: 'delay_start_completion',
            interval: 365,
          },
        },
      },
    }),
    studiesCaracteristiquesCombienChartGroupesPatients: ([
      studyType,
      sponsorType,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              wildcard: {
                'lead_sponsor_type.keyword': sponsorType,
              },
            },
          ],
        },
      },
      aggs: {
        enrollment: {
          range: {
            field: 'enrollment_count',
            ranges: [
              { key: '50-less', to: 50 },
              { key: '50-99', from: 50, to: 100 },
              { key: '100-499', from: 100, to: 500 },
              { key: '500-999', from: 500, to: 1000 },
              { key: '1000-4999', from: 1000, to: 5000 },
              { key: '5000-more', from: 5000 },
            ],
          },
        },
      },
    }),
    studiesCaracteristiquesCombienChartProportionModesRepartition: ([
      studyType,
      sponsorType,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              wildcard: {
                'lead_sponsor_type.keyword': sponsorType,
              },
            },
          ],
        },
      },
      aggs: {
        by_year: {
          terms: {
            field: 'study_start_year',
            size: 30,
          },
          aggs: {
            by_design_allocation: {
              terms: {
                field: 'design_allocation.keyword',
                missing: 'N/A',
              },
            },
          },
        },
      },
    }),
    studiesCaracteristiquesTypes: ([studyType, sponsorType]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              wildcard: {
                'lead_sponsor_type.keyword': sponsorType,
              },
            },
          ],
        },
      },
      aggs: {
        by_year: {
          terms: {
            field: 'study_start_year',
            size: 30,
          },
          aggs: {
            by_intervention_type: {
              terms: {
                field: 'intervention_type.keyword',
                missing: 'N/A',
              },
            },
          },
        },
      },
    }),
    internationalCollaborations: ([observationSnap]) => ({
      size: 0,
      aggs: {
        by_country: {
          terms: {
            field: 'affiliations.detected_countries.keyword',
            exclude: ['fr'],
          },
          aggs: {
            by_oa: {
              terms: {
                field: `oa_details.${observationSnap}.is_oa`,
              },
            },
          },
        },
      },
    }),
    orcidNumber: ([interval, frReasons]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                is_fr_present: true,
              },
            },
            {
              terms: {
                'fr_reasons_present.keyword': frReasons,
              },
            },
          ],
        },
      },
      aggs: {
        orcid_per_year: {
          date_histogram: {
            field: 'creation_date',
            calendar_interval: interval,
          },
          aggs: {
            distinct_orcid: {
              cardinality: {
                field: 'orcid.keyword',
              },
            },
            total_orcid: {
              cumulative_cardinality: {
                buckets_path: 'distinct_orcid',
              },
            },
          },
        },
      },
    }),
    orcidNumberWithFilter: ([interval, frReasons, filter]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                is_fr_present: true,
              },
            },
            {
              terms: {
                'fr_reasons_present.keyword': frReasons,
              },
            },
            {
              term: {
                [`${filter}`]: true,
              },
            },
          ],
        },
      },
      aggs: {
        orcid_per_year: {
          date_histogram: {
            field: 'creation_date',
            calendar_interval: interval,
          },
          aggs: {
            distinct_orcid: {
              cardinality: {
                field: 'orcid.keyword',
              },
            },
            total_orcid: {
              cumulative_cardinality: {
                buckets_path: 'distinct_orcid',
              },
            },
          },
        },
      },
    }),
    orcidIndicator: ([
      myFilter1,
      myField1,
      myField2,
      mySize1 = 10,
      mySize2 = 10,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                [`${myFilter1}`]: true,
              },
            },
          ],
        },
      },
      aggs: {
        my_indicator1: {
          terms: {
            field: myField1,
            size: mySize1,
          },
          aggs: {
            my_indicator2: {
              terms: {
                field: myField2,
                size: mySize2,
              },
            },
          },
        },
      },
    }),
    orcidComplexIndicator: ([
      myFilter1,
      myField1,
      myField2,
      myField3,
      mySize1 = 10,
      mySize2 = 10,
      mySize3 = 10,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                [`${myFilter1}`]: true,
              },
            },
          ],
        },
      },
      aggs: {
        my_indicator1: {
          terms: {
            field: myField1,
            size: mySize1,
          },
          aggs: {
            my_indicator2: {
              terms: {
                field: myField2,
                size: mySize2,
              },
              aggs: {
                my_indicator3: {
                  terms: {
                    field: myField3,
                    size: mySize3,
                  },
                },
              },
            },
          },
        },
      },
    }),
    publicationsByYear: ([
      lastObservationSnap,
      customField,
      needleScientificField = '*',
      minPublicationDate = 2013,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              wildcard: { 'bso_classification.keyword': needleScientificField },
            },
            {
              range: {
                year: {
                  gte: minPublicationDate,
                  lte: getPublicationYearFromObservationSnap(
                    lastObservationSnap,
                  ),
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_year: {
          terms: {
            field: 'year',
            size: 15,
          },
          aggs: {
            by_custom: {
              terms: {
                field: customField,
              },
            },
          },
        },
      },
    }),
    anyByYear: ([lastObservationSnap, field, minPublicationDate = 2013]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              range: {
                year: {
                  gte: minPublicationDate,
                  lte: getPublicationYearFromObservationSnap(
                    lastObservationSnap,
                  ),
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_year: {
          terms: {
            field: 'year',
            size: 15,
          },
          aggs: {
            by_retraction: {
              terms: {
                field: `${field}`,
              },
            },
          },
        },
      },
    }),
    anyByField: ([lastObservationSnap, field, minPublicationDate = 2013]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              range: {
                year: {
                  gte: minPublicationDate,
                  lte: getPublicationYearFromObservationSnap(
                    lastObservationSnap,
                  ),
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_field: {
          terms: {
            field: 'bso_classification.keyword',
          },
          aggs: {
            by_retraction: {
              terms: {
                field: `${field}`,
              },
            },
          },
        },
      },
    }),
    anyByPublisher: ([
      lastObservationSnap,
      field,
      minPublicationDate = 2013,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              range: {
                year: {
                  gte: minPublicationDate,
                  lte: getPublicationYearFromObservationSnap(
                    lastObservationSnap,
                  ),
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_publisher: {
          terms: {
            field: 'publisher_normalized.keyword',
            size: 50,
          },
          aggs: {
            by_retraction: {
              terms: {
                field: `${field}`,
              },
            },
          },
        },
      },
    }),
    retractionsByNature: ([
      lastObservationSnap,
      minPublicationDate = 2013,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              range: {
                year: {
                  gte: minPublicationDate,
                  lte: getPublicationYearFromObservationSnap(
                    lastObservationSnap,
                  ),
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_nature: {
          terms: {
            field: 'retraction_details.retraction_nature.keyword',
          },
        },
      },
    }),
    retractionsByReason: ([
      lastObservationSnap,
      minPublicationDate = 2013,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              range: {
                year: {
                  gte: minPublicationDate,
                  lte: getPublicationYearFromObservationSnap(
                    lastObservationSnap,
                  ),
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_reason: {
          terms: {
            field: 'retraction_details.retraction_reason.keyword',
          },
        },
      },
    }),
    externalIds: ([lastObservationSnap, minPublicationDate = 2013]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              range: {
                year: {
                  gte: minPublicationDate,
                  lte: getPublicationYearFromObservationSnap(
                    lastObservationSnap,
                  ),
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_year: {
          terms: {
            field: 'year',
          },
          aggs: {
            by_external_ids_type: {
              terms: {
                field: 'external_ids.id_type.keyword',
              },
            },
          },
        },
      },
    }),
    publicationsFromHalWithoutDoi: ([
      lastObservationSnap,
      minPublicationDate = 2013,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              range: {
                year: {
                  gte: minPublicationDate,
                  lte: lastObservationSnap,
                },
              },
            },
          ],
          must_not: {
            term: {
              'external_ids.id_type': 'crossref',
            },
          },
        },
      },
      aggs: {
        by_field: {
          terms: {
            field: 'bso_classification.keyword',
          },
          aggs: {
            by_year: {
              terms: {
                field: 'year',
              },
            },
          },
        },
      },
    }),
    datasetsWithAtLeastOneExplicitMention: ([
      lastObservationSnap,
      minPublicationDate = 2013,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              range: {
                year: {
                  gte: minPublicationDate,
                  lte: getPublicationYearFromObservationSnap(
                    lastObservationSnap,
                  ),
                },
              },
            },
            {
              range: {
                'datastet_details.nb_mentions': {
                  gt: 0,
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_publication_year: {
          terms: {
            field: 'year',
            size: 10,
          },
          aggs: {
            is_implicit: {
              terms: {
                field: 'datastet_details.is_implicit_only',
              },
            },
          },
        },
      },
    }),
    datasetsWithAtLeastOneExplicitMentionByDiscipline: ([
      lastObservationSnap,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                year: getPublicationYearFromObservationSnap(
                  lastObservationSnap,
                ),
              },
            },
            {
              range: {
                'datastet_details.nb_mentions': {
                  gt: 0,
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_discipline: {
          terms: {
            field: 'bso_classification.keyword',
            size: 25,
          },
          aggs: {
            is_implicit: {
              terms: {
                field: 'datastet_details.is_implicit_only',
              },
            },
          },
        },
      },
    }),
    codeWithAtLeastOneExplicitMention: ([
      lastObservationSnap,
      minPublicationDate = 2013,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              range: {
                year: {
                  gte: minPublicationDate,
                  lte: getPublicationYearFromObservationSnap(
                    lastObservationSnap,
                  ),
                },
              },
            },
            {
              range: {
                'softcite_details.nb_mentions': {
                  gt: 0,
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_publication_year: {
          terms: {
            field: 'year',
            size: 10,
          },
          aggs: {
            is_implicit: {
              terms: {
                field: 'softcite_details.is_implicit_only',
              },
            },
          },
        },
      },
    }),
    datasetsByCategory: ([
      lastObservationSnap,
      minPublicationDate = 2013,
      aggregationType,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              range: {
                year: {
                  gte: minPublicationDate,
                  lte:
                    getPublicationYearFromObservationSnap(lastObservationSnap) +
                    1,
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_year: {
          terms: {
            size: 15,
            field: 'year',
          },
          aggs: {
            by_type: {
              terms: {
                field: `${aggregationType}.keyword`,
                size: 35,
                missing: 'N/A',
              },
            },
          },
        },
      },
    }),
    wasteByYear: ([
      studyType,
      yearMin,
      yearMax,
      hasResults,
      observationSnap,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              range: {
                study_completion_year: {
                  gte: yearMin,
                  lte: yearMax,
                },
              },
            },
            {
              term: {
                'status.keyword': 'Completed',
              },
            },
            {
              terms: {
                'all_sources.keyword': ['clinical_trials', 'ctis', 'euctr'],
              },
            },
            {
              term: {
                [`results_details.${observationSnap}.has_results_or_publications`]:
                  hasResults,
              },
            },
          ],
          must: [
            {
              exists: {
                field: 'financements.financement_total',
              },
            },
          ],
        },
      },
      aggs: {
        by_year: {
          terms: {
            field: 'study_completion_year',
            order: { _key: 'asc' },
            size: 15,
          },
          aggs: {
            financement_total: {
              sum: {
                field: 'financement_total',
              },
            },
          },
        },
      },
    }),
    studiesResultsByDiffusionBySponsorType: ([
      studyType,
      yearMin,
      yearMax,
    ]) => ({
      size: 0,
      query: {
        bool: {
          filter: [
            {
              term: {
                'study_type.keyword': studyType,
              },
            },
            {
              term: {
                'status.keyword': 'Completed',
              },
            },
            {
              range: {
                study_completion_year: {
                  gte: yearMin,
                  lte: yearMax,
                },
              },
            },
          ],
        },
      },
      aggs: {
        by_lead_sponsor_type: {
          terms: {
            field: 'lead_sponsor_type.keyword',
          },
          aggs: {
            by_results: {
              terms: {
                field: `results_details.${lastObservationClinicalTrials}.has_results_within_3y`,
                missing: false,
              },
              aggs: {
                by_publications_and_results: {
                  terms: {
                    field: `results_details.${lastObservationClinicalTrials}.has_publication_within_3y`,
                    missing: false,
                  },
                },
              },
            },
            by_publications: {
              terms: {
                field: `results_details.${lastObservationClinicalTrials}.has_publication_within_3y`,
                missing: false,
              },
              aggs: {
                by_publications_and_results: {
                  terms: {
                    field: `results_details.${lastObservationClinicalTrials}.has_results_within_3y`,
                    missing: false,
                  },
                },
              },
            },
          },
        },
      },
    }),
    publishingJournalsPresence: () => ({
      size: 0,
      aggs: {
        DDH: {
          terms: {
            field: 'liens.DDH',
            missing: false,
          },
        },
        DOAJ: {
          terms: {
            field: 'liens.DOAJ',
            missing: false,
          },
        },
        'Erih+': {
          terms: {
            field: 'liens.Erih',
            missing: false,
          },
        },
        EZB: {
          terms: {
            field: 'liens.EZB',
            missing: false,
          },
        },
        Hal: {
          terms: {
            field: 'liens.HAL',
            missing: false,
          },
        },
        Latindex: {
          terms: {
            field: 'liens.Latindex',
            missing: false,
          },
        },
        PubMed: {
          terms: {
            field: 'liens.Medline',
            missing: false,
          },
        },
        MIAR: {
          terms: {
            field: 'liens.MIAR',
            missing: false,
          },
        },
        OpenAlex: {
          terms: {
            field: 'liens.OpenAlex',
            missing: false,
          },
        },
        OpenEditorsPlus: {
          terms: {
            field: 'liens.OpenEditorsPlus',
            missing: false,
          },
        },
        OpenPolicyFinder: {
          terms: {
            field: 'liens.OpenPolicyFinder',
            missing: false,
          },
        },
        ROAD: {
          terms: {
            field: 'liens.ROAD',
            missing: false,
          },
        },
        Scopus: {
          terms: {
            field: 'liens.Scopus',
            missing: false,
          },
        },
        Wos: {
          terms: {
            field: 'liens.Wos',
            missing: false,
          },
        },
      },
    }),
    publishingJournalsWikipedia: () => ({
      size: 0,
      aggs: {
        en: {
          terms: {
            field: 'wikipedia.anglais',
            missing: false,
          },
        },
        fr: {
          terms: {
            field: 'wikipedia.français',
            missing: false,
          },
        },
        de: {
          terms: {
            field: 'wikipedia.allemand',
            missing: false,
          },
        },
        cn: {
          terms: {
            field: 'wikipedia.chinois',
            missing: false,
          },
        },
        es: {
          terms: {
            field: 'wikipedia.espagnol',
            missing: false,
          },
        },
        it: {
          terms: {
            field: 'wikipedia.italien',
            missing: false,
          },
        },
        pt: {
          terms: {
            field: 'wikipedia.portugais',
            missing: false,
          },
        },
      },
    }),
    publishingJournalsYears: () => ({
      size: 0,
      aggs: {
        byYear: {
          terms: {
            field: 'dates.debut.keyword',
            missing: 'N/A',
            size: '51',
            order: {
              _key: 'desc',
            },
          },
        },
      },
    }),
  };
  const queryResponse = allOptions[key](parameters) || {};
  if (!queryResponse.query?.bool?.filter) {
    queryResponse.query = { bool: { filter: [] } };
  }
  if (!queryResponse.query.bool.must_not) {
    queryResponse.query.bool.must_not = [];
  }
  if (domain) {
    queryResponse.query.bool.filter.push({
      term: { 'domains.keyword': domain },
    });
  }
  const { bsoCountry, bsoLocalAffiliation, endYear, idTypes, startYear } =
    getURLSearchParams();
  let useBsoCountry = true;
  const isHealthTrialsStudies = objectType.includes('clinicalTrials');
  const isOrcid = objectType.includes('orcid');
  const isThesis = objectType.includes('thesis');
  const isPublications = objectType.includes('publications');
  const isDatasets = objectType.includes('datasets');
  const isBsoEdition = bsoLocalAffiliation === 'bsoedition';
  if (isHealthTrialsStudies || isOrcid || isDatasets || isBsoEdition) {
    // On graphs about interventional trials and observational studies, no filter on country is needed because it is only about France
    useBsoCountry = false;
  }
  if (isHealthTrialsStudies) {
    // Filter on chosen sources (ClinicalTrials, eudrCTR and / or CTIS)
    queryResponse.query.bool.filter.push({
      terms: { 'all_sources.keyword': ES_STUDIES_API_SOURCES },
    });
  }
  if (bsoCountry && useBsoCountry) {
    queryResponse.query.bool.filter.push({
      term: { bso_country_corrected: bsoCountry },
    });
  }
  if (isThesis) {
    queryResponse.query.bool.filter.push({
      terms: { 'external_ids.id_type.keyword': ['nnt_id'] },
    });
    // make sure the thesis taken into account come from the theses.fr source
    // (not HAL only, even with an nnt)
    queryResponse.query.bool.filter.push({
      terms: { 'sources.keyword': ['theses'] },
    });
  }
  if (['publication', 'journal', 'repository', 'external_ids'].includes(key)) {
    idTypes.push('hal_id');
  }
  if (isPublications) {
    queryResponse.query.bool.filter.push({
      terms: { 'external_ids.id_type.keyword': idTypes },
    });
    queryResponse.query.bool.must_not.push({
      terms: { 'external_ids.id_type.keyword': ['nnt_id'] },
    });
    queryResponse.query.bool.filter.push({
      terms: {
        'genre.keyword': [
          'journal-article',
          'proceedings',
          'book-chapter',
          'book',
          'preprint',
        ],
      },
    });
  }
  if (bsoLocalAffiliation) {
    const inputAffiliations = bsoLocalAffiliation
      .split(/[ ,]+/)
      .filter((input) => input.length > 0);
    let affiliationsToSearch = [];
    inputAffiliations.forEach((el) => {
      affiliationsToSearch.push(el);
      affiliationsToSearch.push(el.toLowerCase());
      affiliationsToSearch.push(el.toUpperCase());
    });
    // Filter on unique affiliations
    affiliationsToSearch = [...new Set(affiliationsToSearch)];
    let field = 'bso_local_affiliations.keyword';
    if (isDatasets) {
      field = 'bso3_local_affiliations.keyword';
    }
    queryResponse.query.bool.filter.push({
      terms: {
        [field]: affiliationsToSearch,
      },
    });
    const year = {};
    if (startYear) {
      year.gte = parseInt(startYear, 10);
    }
    if (endYear) {
      year.lte = parseInt(endYear, 10);
    }
    if (!isHealthTrialsStudies && year) {
      queryResponse.query.bool.filter.push({
        range: { year },
      });
    }
  }
  return queryResponse;
}
