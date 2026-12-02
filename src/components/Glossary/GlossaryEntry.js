/* eslint-disable react/require-default-props */
import PropTypes from 'prop-types';
import { FormattedMessage } from 'react-intl';

function GlossaryEntry({ defaultMessage = '?', glossaryKey, intlKey }) {
  return (
    <span className='glossary-entry' data-glossary-key={glossaryKey}>
      <FormattedMessage id={intlKey} defaultMessage={defaultMessage} />
    </span>
  );
}

GlossaryEntry.propTypes = {
  defaultMessage: PropTypes.string,
  glossaryKey: PropTypes.string.isRequired,
  intlKey: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.string),
    PropTypes.string,
  ]).isRequired,
};
export default GlossaryEntry;
