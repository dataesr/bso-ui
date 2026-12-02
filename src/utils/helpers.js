import locals from '../config/locals.json';
import openalex from '../config/openalex.json';
import urls from '../config/urls';

/**
 *
 * @param property
 * @returns {string}
 */
export function getCSSValue(property) {
  return getComputedStyle(document.documentElement).getPropertyValue(property);
}

/**
 *
 * @param property
 * @param value
 */
export function setCSSProperty(property, value) {
  document.documentElement.style.setProperty(property, value);
}

/**
 *
 * @param date
 * @param lang
 * @returns {string}
 */
export function getFormattedDate(date, lang) {
  const dateFormat = { fr: 'fr-fr', en: 'en-en' };
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(date).toLocaleDateString(dateFormat?.[lang] ?? 'fr-fr', options);
}

/**
 *
 * @param path
 * @param object
 * @returns {*}
 * Returns null if path does not exist in object
 */
export function getValueByPath(path, object) {
  return path
    .split('.')
    .reduce((p, prop) => (p && prop in p ? p[prop] : null), object);
}

/**
 *
 * @param array
 * @param path
 * @returns {*[]}
 */
export function sortByPath(array, path) {
  return [...array].sort((a, b) => {
    const valueA = a ? getValueByPath(path, a).toLowerCase() : 0;
    const valueB = b ? getValueByPath(path, b).toLowerCase() : 0;
    return valueA && valueA.localeCompare ? valueA.localeCompare(valueB) : 0;
  });
}

/**
 *
 * @param num
 * @param precision
 * @returns {string}
 */
export function cleanNumber(num, precision = 1, small = false) {
  let myCleanedNumber;
  if (num < 1000 && small === false) {
    myCleanedNumber = num?.toFixed(0);
  } else {
    const units = ['k', 'M', 'B', 'T', 'Q'];
    const unit = Math.floor((num / 1.0e1)?.toFixed(0)?.toString()?.length);
    const r = unit % 3;
    const x = Math.abs(Number(num)) / Number(`1.0e+${unit - r}`);
    const finalUnit = units[Math.floor(unit / 3) - 1] || '';
    myCleanedNumber = `${x?.toFixed(precision)} ${finalUnit}`;
  }
  return myCleanedNumber;
}

/**
 *
 * @param num
 * @param lang
 * @param options
 * @returns {*}
 */
export function formatNumberByLang(num, lang, options = {}) {
  return Intl.NumberFormat(`${lang}-${lang.toUpperCase()}`, options).format(
    num,
  );
}

export function getPercentageYAxis(
  showTotal = true,
  max = null,
  absolute = false,
  precision = 0,
) {
  const suffix = absolute ? '' : ' %';
  const axis = {
    title: { text: '' },
    stackLabels: {
      enabled: true,
      formatter() {
        return showTotal && this.total
          ? this.total.toFixed(precision).concat(suffix)
          : '';
      },
      style: {
        fontWeight: 'bold',
        fontSize: '15px',
      },
    },
    labels: {
      formatter() {
        return this.axis.defaultLabelFormatter.call(this).concat(suffix);
      },
    },
  };
  if (max) {
    axis.max = max;
  }
  return axis;
}

/**
 *
 * @param keys
 */
export function clearSessionStorage(keys) {
  for (let i = 0; i < keys.length; i += 1) {
    sessionStorage.removeItem(keys[i]);
  }
}

/**
 *
 * @param observationSnap
 * @returns {string}
 */
export function getPublicationYearFromObservationSnap(observationSnap) {
  let publicationYear;
  if (observationSnap.length > 4) {
    publicationYear = parseFloat(observationSnap.substring(0, 4)) - 1;
  } else {
    publicationYear = observationSnap - 1;
  }
  return publicationYear;
}

export function getObservationLabel(
  observationSnap,
  intl,
  newline = false,
  verbose = false,
) {
  let label = observationSnap?.substring(0, 4);
  if (observationSnap?.length > 4) {
    const quarter = observationSnap?.substring(4, 6);
    const sep = newline ? '<br/>' : ' - ';
    if (intl?.messages?.[`app.${quarter}`] && (verbose || quarter !== 'Q4')) {
      label = label
        .concat(sep)
        .concat(intl.formatMessage({ id: `app.${quarter}` }));
    }
  }
  return label;
}

/**
 *
 * @param id
 * @param domain
 * @returns {string}
 */
export function withDomain(id, domain = 'national') {
  // TODO change graph id format
  return `app.${domain || 'national'}-${id}`;
}

/**
 *
 * @param id
 * @param studyType
 * @returns {string}
 */
export function withtStudyType(id, studyType = 'Interventional') {
  let newId = id;
  if (studyType) {
    newId = id.replace('-', `-${studyType.toLowerCase() || 'interventional'}.`);
  }
  return newId;
}

/**
 *
 * @param id
 * @param domain
 * @param studyType
 * @returns {string}
 * Context includes domain and studyType infos
 */
export function withContext(id, domain, studyType) {
  return withtStudyType(withDomain(id, domain), studyType);
}

/**
 * List all the sources used to build a graph
 * @param {string} id
 * @param {string[]} otherSources
 * @returns {string}
 */
export function getSources(id, otherSources = []) {
  console.log(id);
  const sources = [];
  if (id.includes('repositories.datasets')) {
    sources.push('Datacite');
  }
  if (id.includes('-publi.') || id.includes('publication')) {
    sources.push('Unpaywall');
    sources.push('HAL');
  }
  if (
    id.includes('health-general')
    || id.includes('health-caracteristiques')
    || id.includes('health-promoteurs')
    || id.includes('health-resultats')
  ) {
    sources.push('clinicaltrials.gov');
    sources.push('EU Clinical Trial Register');
    sources.push('CTIS');
  }
  if (id.includes('health-publi')) {
    sources.push('PubMed');
  }
  if (id.includes('couts-publi')) {
    sources.push('openAPC');
    sources.push('DOAJ');
  }
  if (id.includes('publishers.poids-revue')) {
    sources.push('beallslist.net');
  }
  if (
    id.includes('thesis')
    || id.includes('orcid.general.creation-by-year')
    || id.includes('orcid.general.chart-indicator-these-year')
    || id.includes('orcid.general.chart-indicator-these-discipline')
  ) {
    sources.push('theses.fr');
  }
  if (id.includes('hal')) {
    sources.push('HAL');
  }
  if (id.includes('orcid')) {
    sources.push('ORCID');
  }
  if (id.includes('idref')) {
    sources.push('idref');
  }
  if (id.includes('retractions')) {
    sources.push('Retractation Watch');
  }
  if (id.includes('preprints')) {
    sources.push('Crossref preprint matching dataset');
  }
  if (id === 'general.waste.money-waste') {
    sources.push('SIRANo');
  }
  if (id.includes('publishing.journals')) {
    sources.push('Mir@bel');
  }
  if (id.includes('other.policy.open-science-policy')) {
    sources.push('MESRE DGESIP/DGRI - SIES - Enquête sur les moyens consacrés à la R&D');
  }
  if (id.includes('publi.apc.')) {
    sources.push('SIRIS Academic');
  }
  sources.push('MESRE');
  sources.push(...otherSources);
  // Deduplicate sources
  const result = [...new Set(sources)];
  result.sort();
  return result.join(', ');
}

/**
 *
 * @param str
 * @returns {string}
 * Capitalize the first letter of a word
 */
export function capitalize(str) {
  if (typeof str === 'string') {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
  return str;
}

/**
 *
 * @param str
 * @param key
 * @param array
 * @returns array
 */
export function stringIsIntTheKitchen(str, key, array) {
  return array.filter((elm) => str.startsWith(elm[key]));
}

/**
 *
 * @returns boolean
 */
export function isInLocal() {
  return (
    window.location.hostname === 'localhost'
    || window.location.hostname === '127.0.0.1'
  );
}

/**
 * Return true if the app in running in production mode
 * @returns boolean
 */
export function isInProduction() {
  return process.env.REACT_APP_ENV === 'production';
}

/**
 * Calculate the bsoLocalAffiliation identifier according to the urlSearchParams
 * @param {Object} urlSearchParams
 * @returns {string}
 */
function getLocalAffiliation(urlSearchParams) {
  // Should adapt the graph only in iframes (aka integration url) or publishing part
  // Prevent seeing the whole website for a bsoLocalAffiliation
  if ((!window.location.href.includes('/integration/')
    // BSO Edition because the bsoLocalaffiliation will be forced later
    && !window.location.href.includes(urls.publishing.fr)
    && !window.location.href.includes(urls.publishing.en))
    // No bsoLocalAffiliation is taken into consideration for health graphs, this is managed in a different way
    || (window.location.href.includes('/integration/') && window.location.href.includes('/health/'))
  ) {
    return undefined;
  }
  // Merge the 2 sources files: ./src/config/openalex.json and ./src/config/locals.json
  // If a key is present in both files, locals.json is the one the should be kept
  const allNames = { ...openalex, ...locals };
  let bsoLocalAffiliation = urlSearchParams?.get('bsoLocalAffiliation')?.replace('https://ror.org/', '') || undefined;
  // If bsoLocalAffiliation is a key in the config files, return it as it is
  if (
    Object.keys(allNames)
      .map((item) => item.toLowerCase())
      .includes(bsoLocalAffiliation)
  ) {
    return bsoLocalAffiliation;
  }
  // If bsoLocalAffiliation is one of the fields "paysage", "ror" or "openalex", return the matched key
  const matched = Object.keys(allNames).filter((key) => [
    allNames[key]?.paysage?.toLowerCase(),
    allNames[key]?.ror?.toLowerCase(),
    allNames[key]?.ror?.replace('https://ror.org/', '')?.toLowerCase(),
    allNames[key]?.openalex?.toLowerCase(),
    allNames[key]?.openalex?.replace('https://openalex.org/institutions/', '')?.toLowerCase(),
  ].includes(bsoLocalAffiliation));
  if (bsoLocalAffiliation && matched.length > 0) {
    bsoLocalAffiliation = matched[0].toLocaleLowerCase();
  }
  return bsoLocalAffiliation;
}

/**
 * Create a dedicated object from search location
 * @param {string} search
 * @returns {Object}
 */
export function getURLSearchParams(intl = undefined, id = '') {
  const urlSearchParams = new URLSearchParams(window.location.search);
  const bsoLocalAffiliation = getLocalAffiliation(urlSearchParams);
  // Merge the 2 sources files: ./src/config/openalex.json and ./src/config/locals.json
  // If a key is present in both files, locals.json is the one the should be kept
  const allNames = { ...openalex, ...locals };
  const localsLowerCase = Object.fromEntries(
    Object.entries(allNames).map(([k, v]) => [k.toLowerCase(), v]),
  );
  // If bsoLocalAffiliation is one of the fields "paysage", "ror" or "openalex", return the matched key
  const matched = Object.keys(allNames).filter((key) => [
    allNames[key]?.paysage?.toLowerCase(),
    allNames[key]?.ror?.toLowerCase(),
    allNames[key]?.ror?.replace('https://ror.org/', '')?.toLowerCase(),
    allNames[key]?.openalex?.toLowerCase(),
    allNames[key]?.openalex?.replace('https://openalex.org/', '')?.toLowerCase(),
  ].includes(bsoLocalAffiliation?.toLowerCase()));
  // Set the object settings from bsoLocalAffiliation
  const localAffiliationSettings = localsLowerCase?.[bsoLocalAffiliation?.toLowerCase()] ?? localsLowerCase?.[matched?.[0]];
  const alias = localAffiliationSettings?.alias;
  const bsoCountry = urlSearchParams.get('bsoCountry')?.toLowerCase()
    || localAffiliationSettings?.country
    || 'fr';
  let lastObservationYear = '2025Q4';
  if (urlSearchParams.get('lastObservationYear')?.toLowerCase() === 'latest') {
    lastObservationYear = process.env.REACT_APP_LAST_OBSERVATION;
  } else if (urlSearchParams.get('lastObservationYear')?.toLowerCase()) {
    lastObservationYear = urlSearchParams
      .get('lastObservationYear')
      ?.toLowerCase();
  } else if (localAffiliationSettings?.lastObservationYear) {
    lastObservationYear = localAffiliationSettings?.lastObservationYear;
  } else if (bsoLocalAffiliation === undefined) {
    lastObservationYear = process.env.REACT_APP_LAST_OBSERVATION;
  }
  let firstObservationYear = '2018';
  if (urlSearchParams.get('firstObservationYear')?.toLowerCase() === 'latest') {
    firstObservationYear = '2018';
  } else {
    firstObservationYear = urlSearchParams.get('firstObservationYear')?.toLowerCase()
      || localAffiliationSettings?.firstObservationYear
      || '2018';
  }
  const agency = urlSearchParams.get('agency')?.toLowerCase()
    || localAffiliationSettings?.agency;
  const idTypes = ['crossref'];
  const useHalId = (urlSearchParams.get('useHalId')?.toLowerCase() || 'false') === 'true';
  if (useHalId) {
    idTypes.push('hal_id');
    firstObservationYear = '2022';
  }
  const displayComment = !(
    urlSearchParams.get('displayComment')?.toLowerCase() === 'false'
  );
  const displayFooter = !(
    urlSearchParams.get('displayFooter')?.toLowerCase() === 'false'
  );
  const isPublication = window.location.pathname.startsWith('/publication')
    || id.startsWith('publi.')
    || id.startsWith('app.national-publi')
    || id.startsWith('app.health-publi');
  let commentsName = intl?.formatMessage({ id: 'app.french', defaultMessage: 'françaises' })
    || 'françaises';
  if (
    id.includes(
      'publi.general.dynamique-ouverture.chart-taux-ouverture-article',
    )
    && commentsName === 'françaises'
  ) {
    commentsName = 'français';
  }
  let displayTitle;
  let endYear;
  let name;
  let source;
  let startYear = 2013;
  const selectedLang = sessionStorage.getItem('__bso_lang__');
  const commentsNameProperty = selectedLang === 'en' ? 'commentsNameEN' : 'commentsName';

  if (bsoLocalAffiliation) {
    const bsoLocalAffiliations = bsoLocalAffiliation.split(/[ ,]+/);
    const localAffiliationsSettings = bsoLocalAffiliations.map((item) => {
      const matchedLocal = Object.keys(allNames).filter((key) => [
        allNames[key]?.paysage?.toLowerCase(),
        allNames[key]?.ror?.toLowerCase(),
        allNames[key]?.ror?.replace('https://ror.org/', '')?.toLowerCase(),
        allNames[key]?.openalex?.toLowerCase(),
        allNames[key]?.openalex?.replace('https://openalex.org/', '')?.toLowerCase(),
      ].includes(item?.trim()?.toLowerCase()));
      return localsLowerCase?.[item?.toLowerCase()] ?? localsLowerCase?.[matchedLocal?.[0]];
    });
    commentsName = urlSearchParams.get('commentsName')?.toLowerCase()
      || localAffiliationsSettings.map((item) => item?.[commentsNameProperty]).join(` ${intl?.formatMessage({ id: 'app.commons.and', defaultMessage: 'et' })} `)
      || intl
        ?.formatMessage({
          id: 'app.of-perimeter',
          defaultMessage: 'du périmètre',
        })
        .concat(` ${bsoLocalAffiliation}`)
      || intl?.formatMessage({ id: 'app.french', defaultMessage: 'françaises' })
      || 'françaises';
    displayTitle = !(
      (
        urlSearchParams.get('displayTitle')
        || localAffiliationSettings?.displayTitle
      )?.toLowerCase() === 'false'
    );
    if (
      urlSearchParams.get('lastObservationYear')?.toLowerCase() === 'latest'
      || urlSearchParams.get('endYear')?.toLowerCase() === 'latest'
    ) {
      endYear = parseInt(process.env.REACT_APP_LAST_OBSERVATION, 10) - 1;
    } else {
      endYear = parseInt(
        urlSearchParams.get('endYear')?.toLowerCase()
          || localAffiliationSettings?.endYear,
        10,
      );
    }
    name = urlSearchParams.get('name')?.toLowerCase()
      || localAffiliationsSettings.map((item) => item?.name).join(` ${intl?.formatMessage({ id: 'app.commons.and', defaultMessage: 'et' })} `)
      || capitalize(
        intl
          ?.formatMessage({ id: 'app.perimeter', defaultMessage: 'Périmètre' })
          .concat(` ${bsoLocalAffiliation}`),
      );
    source = urlSearchParams.get('source')?.toLowerCase()
      || localAffiliationSettings?.source;
    if (urlSearchParams.get('startYear')?.toLowerCase() === 'latest') {
      startYear = 2013;
    } else {
      startYear = parseInt(
        urlSearchParams.get('startYear')?.toLowerCase()
          || localAffiliationSettings?.startYear
          || 2013,
        10,
      );
    }
  }

  if (isPublication) {
    if (useHalId) {
      commentsName = commentsName.concat(
        ', ',
        intl?.formatMessage({
          id: 'app.doi-hal',
          defaultMessage: 'avec un DOI Crossref ou un identifiant HAL',
        }),
        ',',
      );
    } else {
      commentsName = commentsName.concat(
        ', ',
        intl?.formatMessage({
          id: 'app.doi',
          defaultMessage: 'avec un DOI Crossref',
        }),
        ',',
      );
    }
  }

  return {
    agency,
    bsoCountry,
    bsoLocalAffiliation: alias || bsoLocalAffiliation,
    commentsName,
    displayComment,
    displayTitle,
    displayFooter,
    endYear,
    firstObservationYear,
    idTypes,
    lastObservationYear,
    name,
    source,
    startYear,
  };
}

export function getAllIndexes(arr, val) {
  const indexes = [];
  for (let i = 0; i < arr.length; i += 1) if (arr[i] === val) indexes.push(i);
  return indexes;
}
