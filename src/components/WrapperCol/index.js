import { Col, Container, Row } from '@dataesr/react-dsfr';
import PropTypes from 'prop-types';

function WrapperCol({ active = true, children, columns, container = true, gutters = true }) {
  let composition = children;
  if (active) {
    composition = (
      <Col n={columns}>
        {container ? (
          <Container fluid>
            <Row gutters={gutters}>{children}</Row>
          </Container>
        ) : (
          children
        )}
      </Col>
    );
  }
  return composition;
}

WrapperCol.propTypes = {
  active: PropTypes.bool,
  children: PropTypes.arrayOf(PropTypes.element).isRequired,
  columns: PropTypes.string.isRequired,
  container: PropTypes.bool,
  gutters: PropTypes.bool,
};

export default WrapperCol;
