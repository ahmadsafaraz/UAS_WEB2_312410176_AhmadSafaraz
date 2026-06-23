<?php

namespace App\Filters;

use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;
use CodeIgniter\Filters\FilterInterface;
use App\Models\UserModel;

class AuthFilter implements FilterInterface
{
    public function before(RequestInterface $request, $arguments = null)
    {
        $authHeader = $request->getHeaderLine('Authorization');

        // DEBUG - hapus setelah selesai
        log_message('error', 'AUTH HEADER: ' . $authHeader);

        if (empty($authHeader) || strpos($authHeader, 'Bearer ') !== 0) {
            return service('response')
                ->setStatusCode(401)
                ->setJSON([
                    'status'  => 401,
                    'message' => 'Token tidak ditemukan. Akses ditolak.'
                ]);
        }

        $token = trim(substr($authHeader, 7));

        log_message('error', 'TOKEN: ' . $token);

        if (empty($token)) {
            return service('response')
                ->setStatusCode(401)
                ->setJSON([
                    'status'  => 401,
                    'message' => 'Token kosong.'
                ]);
        }

        try {
            $userModel = new UserModel();
            $user = $userModel->where('token', $token)->first();

            log_message('error', 'USER FOUND: ' . json_encode($user));

            if (!$user) {
                return service('response')
                    ->setStatusCode(401)
                    ->setJSON([
                        'status'  => 401,
                        'message' => 'Token tidak valid.'
                    ]);
            }
        } catch (\Exception $e) {
            log_message('error', 'AUTH ERROR: ' . $e->getMessage());
            return service('response')
                ->setStatusCode(500)
                ->setJSON([
                    'status'  => 500,
                    'message' => $e->getMessage()
                ]);
        }
    }

    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null)
    {
        return $response;
    }
}