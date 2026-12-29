import { deliver } from '../server/deliver.js';
export default (req, res) => deliver(req, res, 'newsletter');
