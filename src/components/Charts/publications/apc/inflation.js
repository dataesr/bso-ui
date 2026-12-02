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
  optionsGraph.series = [
    {
      name: 'Voie dorée',
      color: getCSSValue('--apc-orange'),
      data: [
        100.0, 102.7, 122.3, 139.6, 131.7, 138.2, 145.1, 150.7, 159.1, 173.6, 192.8, 219.1, 217.5,
      ],
    },
    {
      name: 'Voie hybride',
      color: getCSSValue('--apc-blue'),
      data: [
        100.0, 103.9, 125.7, 136.4, 135.0, 136.3, 140.5, 149.8, 152.4, 171.5, 159.1, 181.2, 186.7,
      ],
    },
  ];
  optionsGraph.xAxis = {
    ...optionsGraph.xAxis,
    categories: [2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  };
  optionsGraph.yAxis = {
    ...optionsGraph.yAxis,
    title: { text: 'Indice, 2013 = 100' },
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
