"""Offline invariants: no broker connection, orders or real P&L are claimed."""
import unittest
from orbiquant_broker_registry import BROKERS, BY_ID, broker_catalog, select_broker, historical_feed_ready, validated_symbol, ORDER_EXECUTION_ENABLED

class BrokerCatalogTest(unittest.TestCase):
    def test_exact_five_providers(self):
        self.assertEqual(set(BY_ID), {'zerodha','swastika','dhan','mandot','kotak-neo'})
    def test_all_start_disconnected(self):
        self.assertTrue(all(x['status']=='NOT_CONNECTED' for x in broker_catalog()))
        self.assertFalse(any(x['data_verified'] or x['order_execution_enabled'] for x in broker_catalog()))
    def test_kotak_neo_is_coming_soon(self):
        self.assertTrue(BY_ID['kotak-neo'].coming_soon)
        self.assertTrue(next(x for x in broker_catalog() if x['id']=='kotak-neo')['coming_soon'])
        with self.assertRaises(ValueError): select_broker('kotak-neo')
    def test_selection_is_not_authentication(self):
        self.assertEqual(select_broker('dhan'),'dhan')
        self.assertFalse(historical_feed_ready(broker_id='dhan',session_valid=False,data_plan_valid=True,permitted=True))
        with self.assertRaises(ValueError): select_broker('unknown')
    def test_data_gate_and_paper_only(self):
        self.assertFalse(ORDER_EXECUTION_ENABLED)
        self.assertTrue(historical_feed_ready(broker_id='mandot',session_valid=True,data_plan_valid=True,permitted=True))
        with self.assertRaises(ValueError): validated_symbol('FINNIFTY')
        self.assertEqual(validated_symbol('NIFTY'),'NIFTY')

if __name__=='__main__': unittest.main()
