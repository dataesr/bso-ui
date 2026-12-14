/* eslint-disable react/require-default-props */
import Highcharts from 'highcharts';
import HCExportingData from 'highcharts/modules/export-data';
import HCExporting from 'highcharts/modules/exporting';
import HighchartsReact from 'highcharts-react-official';
import PropTypes from 'prop-types';
import { useEffect, useRef, useState } from 'react';
import { useIntl } from 'react-intl';

import customComments from '../../../../utils/chartComments';
import { getGraphOptions } from '../../../../utils/chartOptions';
import { domains, graphIds } from '../../../../utils/constants';
import { getCSSValue, withDomain } from '../../../../utils/helpers';
import ChartWrapper from '../../../ChartWrapper';
import GraphComments from '../../graph-comments';

HCExporting(Highcharts);
HCExportingData(Highcharts);

function Chart({ domain = '', hasComments = true, hasFooter = true, id = 'publi.apc.inflation' }) {
  const chartRef = useRef();
  const intl = useIntl();
  const [chartComments, setChartComments] = useState('');
  const idWithDomain = withDomain(id, domain);
  const optionsGraph = getGraphOptions({ id, intl });
  optionsGraph.plotOptions = {
    ...optionsGraph.plotOptions,
    series: {
      stacking: 'normal',
      dataLabels: {
        color: 'black',
        enabled: true,
        format: '{y} €',
      },
    },
  };
  optionsGraph.series = [
    {
      name: 'Voie dorée',
      color: getCSSValue('--apc-orange'),
      data: [
        1133, 1164, 1386, 1582, 1492, 1566, 1644, 1707, 1803, 1967, 2184, 2482, 2464,
      ],
    },
    {
      name: 'Voie hybride',
      color: getCSSValue('--apc-blue'),
      data: [
        1802, 1873, 2265, 2458, 2432, 2456, 2532, 2700, 2747, 3091, 2867, 3266, 3365,
      ],
    },
  ];
  optionsGraph.xAxis = {
    ...optionsGraph.xAxis,
    categories: [2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  };
  optionsGraph.yAxis = {
    ...optionsGraph.yAxis,
    title: { text: 'Prix unitaire médian (€)' },
  };

  useEffect(() => {
    setChartComments(customComments({}, idWithDomain, intl));
  }, [idWithDomain, intl]);

  return (
    <ChartWrapper
      chartRef={chartRef}
      domain=''
      hasComments={false}
      hasFooter={hasFooter}
      id={id}
    >
      <HighchartsReact
        highcharts={Highcharts}
        id={idWithDomain}
        options={optionsGraph}
        ref={chartRef}
      />
      {hasComments && chartComments && (
        <GraphComments comments={chartComments} hasFooter={hasFooter} />
      )}
    </ChartWrapper>
  );
}

Chart.propTypes = {
  domain: PropTypes.oneOf(domains),
  hasComments: PropTypes.bool,
  hasFooter: PropTypes.bool,
  id: PropTypes.oneOf(graphIds),
};
export default Chart;
